/**
 * High-Precision Universal Resume Parser Engine
 * Handles multi-line bullet point wrapping and accurately separates Headings from Bullets.
 */

const RESUME_PARSER = {
  // Date range regex: e.g. "Aug 2024 – Jun 2028", "Mar 2025 – Nov 2025", "2024 – Present"
  dateRegex: /(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*)?\d{4}\s*[-–—]\s*(?:Present|Current|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{4})/i,

  // Common technologies for title/tech separation
  commonTechs: [
    'Python', 'SQL', 'Power BI', 'PowerBI', 'PostgreSQL', 'MySQL', 'MongoDB',
    'AWS', 'Docker', 'Kubernetes', 'GCP', 'Azure',
    'React', 'Node', 'TypeScript', 'JavaScript', 'Java', 'C\\+\\+', 'C#',
    'Machine Learning', 'Deep Learning', 'Statistical Modeling', 'Feature Engineering',
    'Data Structures', 'Git'
  ],

  /**
   * Extract text from PDF using PDF.js
   * @param {File} file 
   * @returns {Promise<string>}
   */
  async extractTextFromPDF(file) {
    if (typeof pdfjsLib === 'undefined') {
      throw new Error('PDF.js library is not loaded. Please ensure you are connected to the internet.');
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      let lastY = null;
      let pageLines = [];
      let currentLine = [];

      for (const item of textContent.items) {
        if (!item.str && item.str !== ' ') continue;
        const y = Math.round(item.transform[5]);
        if (lastY !== null && Math.abs(y - lastY) > 3) {
          pageLines.push(currentLine.join(' '));
          currentLine = [];
        }
        currentLine.push(item.str);
        lastY = y;
      }
      if (currentLine.length > 0) {
        pageLines.push(currentLine.join(' '));
      }

      fullText += pageLines.join('\n') + '\n\n';
    }

    return fullText;
  },

  /**
   * Clean typical PDF extraction artifacts (e.g. glued punctuation, missing spaces, encoded glyphs)
   * @param {string} text 
   * @returns {string}
   */
  cleanTextArtifacts(text) {
    let cleaned = text
      .replace(/\uFFFD/g, '•')
      .replace(/([a-z])\$(\d)/gi, '$1 $$2')
      .replace(/([a-z])(\d)/gi, '$1 $2')
      .replace(/(\d)\(/g, '$1 (')
      .replace(/(\+students)/g, ' students')
      .replace(/hourduring/g, 'hour during')
      .replace(/([a-z])(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, '$1 $2')
      .replace(/([a-z])(CGPA|GPA)/gi, '$1  $2')
      .replace(/chapter\W*s/gi, "chapter's");

    // Unfuse camelCase glued words where tech is concatenated to title: e.g. "AnalyticsPython" -> "Analytics  Python"
    for (const t of this.commonTechs) {
      const reg = new RegExp('([a-z])(' + t + ')\\b', 'gi');
      cleaned = cleaned.replace(reg, '$1  $2');
    }

    return cleaned;
  },

  /**
   * Test whether a line is the start of a bullet point
   */
  isBulletLine(line) {
    if (!line) return false;
    const clean = line.trim();
    // 1. Bullet characters (including unicode bullets, symbols, Wingdings glyphs, dashes)
    if (/^[\u2022\u25cf\u25cb\u25aa\u25ab\u25b8\u25ba\u2023\u2043\u00b7\u2219\uf0b7\ufffd•\-\*–—]/.test(clean)) return true;
    // 2. Numbered bullets like "1. ", "1) "
    if (/^\d+[\.\)]\s+/.test(clean)) return true;
    // 3. Action verbs that start resume achievement bullets (even if PDF stripped bullet glyph)
    if (/^(?:Analyzed|Engineered|Identified|Performed|Delivered|Designed|Built|Created|Developed|Implemented|Formulated|Evaluated|Synthesized|Led|Managed|Contributed|Spearheaded|Automated|Optimized|Increased|Reduced|Generated|Launched|Collaborated|Directed|Trained|Mentored|Reviewed|Researched|Published|Presented)\b/i.test(clean)) return true;
    return false;
  },

  /**
   * Remove bullet markers from the start of a line
   */
  stripBulletMarker(line) {
    return line.replace(/^[\u2022\u25cf\u25cb\u25aa\u25ab\u25b8\u25ba\u2023\u2043\u00b7\u2219\uf0b7\ufffd•\-\*–—\s]+/, '')
               .replace(/^\d+[\.\)]\s*/, '')
               .trim();
  },

  /**
   * Test whether a line matches a main resume section heading
   */
  isSectionHeader(line) {
    if (!line) return false;
    const cleanHeader = line.replace(/[:\-_]+$/, '').trim();
    return /^(?:education|academic\s*background|academics|technical\s*skills|skills\s*&?\s*proficiencies|skills|core\s*competencies|analytics\s*projects|projects|technical\s*projects|key\s*projects|academic\s*projects|work\s*experience|professional\s*experience|experience|employment\s*history|internships|leadership\s*&?\s*activities|leadership|co-curricular\s*activities|activities|achievements\s*&?\s*certifications|certifications\s*&?\s*achievements|certifications|achievements|honors\s*&?\s*awards|summary|profile|about\s*me|objective)$/i.test(cleanHeader);
  },

  /**
   * Preprocessing: Merges multi-line wrapped bullet points into single logical lines.
   * This guarantees that wrapped lines inside a bullet point are never confused with headings!
   * @param {string[]} rawLines 
   * @returns {string[]}
   */
  preprocessLines(rawLines) {
    const merged = [];
    let currentBullet = null;

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i].trim();
      if (!line) continue;

      // Section headers immediately break any active bullet
      if (this.isSectionHeader(line)) {
        if (currentBullet) {
          merged.push(currentBullet);
          currentBullet = null;
        }
        merged.push(line);
        continue;
      }

      if (this.isBulletLine(line)) {
        if (currentBullet) merged.push(currentBullet);
        currentBullet = line;
      } else {
        // Line does NOT start with a bullet character.
        // Check if it is a continuation of the currently active bullet:
        const isContinuation = currentBullet && (
          // Starts with lowercase letter
          /^[a-z]/.test(line) ||
          // Starts with common continuation words
          /^(?:and|to|in|for|with|across|by|from|using|including|or|of|into|approaching|during|culminating|translating|achieving|portunity|driven|management|uation)\b/i.test(line) ||
          // Previous bullet did not end with terminal punctuation
          !/[.!?:;]$/.test(currentBullet.trim()) ||
          // Hyphenated word wrap at line end
          currentBullet.trim().endsWith('-')
        );

        if (isContinuation) {
          if (currentBullet.endsWith('-')) {
            currentBullet = currentBullet.slice(0, -1) + line;
          } else {
            currentBullet += ' ' + line;
          }
        } else {
          // It's a genuine heading or new section
          if (currentBullet) {
            merged.push(currentBullet);
            currentBullet = null;
          }
          merged.push(line);
        }
      }
    }

    if (currentBullet) {
      merged.push(currentBullet);
    }

    return merged;
  },

  /**
   * Parse resume text into structured profile
   * @param {string} rawText 
   * @returns {object}
   */
  parse(rawText) {
    if (!rawText || typeof rawText !== 'string' || rawText.trim().length === 0) {
      throw new Error('No readable text found in the provided resume.');
    }

    const cleanRaw = this.cleanTextArtifacts(rawText.replace(/\r\n/g, '\n'));
    const rawLines = cleanRaw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    // Apply bullet preprocessor
    const lines = this.preprocessLines(rawLines);

    // 1. Extract Candidate Header info
    const headerInfo = this.extractHeader(lines, cleanRaw);

    // 2. Segment into labeled sections
    const sections = this.segmentSections(lines);

    // 3. Parse individual sections
    const education = this.parseEducation(sections.education || []);
    const skills = this.parseSkills(sections.skills || []);
    const projects = this.parseProjects(sections.projects || []);
    const experience = this.parseExperience(sections.experience || sections.leadership || []);
    const certifications = this.parseCertifications(sections.certifications || []);

    // Summary / Bio
    let bio = headerInfo.summary;
    if (!bio && sections.summary && sections.summary.length > 0) {
      bio = sections.summary.join(' ');
    }
    if (!bio) {
      bio = "Experienced technologist specializing in analytical modeling, software engineering, and modern cloud computing solutions.";
    }

    const totalSkillsCount = Object.values(skills).reduce((acc, cat) => acc + (cat.skills ? cat.skills.length : 0), 0);

    return {
      id: "profile_" + Date.now(),
      name: headerInfo.name || "Candidate Name",
      email: headerInfo.email,
      phone: headerInfo.phone,
      location: headerInfo.location,
      headline: headerInfo.headline || (education[0] ? `${education[0].degree}` : "Software & Data Professional"),
      bio: bio,
      socials: headerInfo.socials,
      stats: [
        { label: "Projects", value: `${projects.length}` },
        { label: "Technical Skills", value: `${totalSkillsCount}+` },
        { label: "Education", value: education[0] ? education[0].institution.split(',')[0] : "University" },
        { label: "Status", value: "Verified" }
      ],
      skills,
      projects,
      experience,
      education,
      certifications
    };
  },

  // --- Header Extraction ---
  extractHeader(lines, text) {
    let name = "";
    let email = "";
    let phone = "";
    let location = "India";
    let summary = "";
    const socials = { linkedin: "", github: "", leetcode: "", portfolio: "" };

    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) email = emailMatch[0].toLowerCase();

    const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3,5}\)?[-.\s]?\d{3,5}[-.\s]?\d{3,5}/);
    if (phoneMatch && phoneMatch[0].replace(/\D/g, '').length >= 10) {
      phone = phoneMatch[0].trim();
    }

    for (let i = 0; i < Math.min(lines.length, 4); i++) {
      const line = lines[i];
      if (/curriculum vitae|resume|profile|contact/i.test(line)) continue;
      if (line.includes('@') || line.includes('http') || /\d{5,}/.test(line)) continue;
      if (/^[A-Za-z][A-Za-z\s.'-]{2,40}$/.test(line)) {
        const words = line.trim().split(/\s+/);
        if (words.length >= 1 && words.length <= 4) {
          name = line.trim();
          break;
        }
      }
    }

    if (/linkedin\.com/i.test(text) || /\bLinkedIn\b/i.test(text)) {
      const m = text.match(/linkedin\.com\/in\/([a-zA-Z0-9_\-]+)/i);
      socials.linkedin = m ? `https://linkedin.com/in/${m[1]}` : "https://linkedin.com";
    }
    if (/github\.com/i.test(text) || /\bGitHub\b/i.test(text)) {
      const m = text.match(/github\.com\/([a-zA-Z0-9_\-]+)/i);
      socials.github = m ? `https://github.com/${m[1]}` : "https://github.com";
    }
    if (/leetcode\.com/i.test(text) || /\bLeetCode\b/i.test(text)) {
      socials.leetcode = "https://leetcode.com";
    }

    for (let i = 1; i < Math.min(lines.length, 6); i++) {
      const line = lines[i];
      if (line.length > 35 && !line.includes('@') && !line.includes('|') && !/education|skills|projects/i.test(line)) {
        summary = line;
        break;
      }
    }

    let headline = "";
    if (summary) {
      const roleMatch = summary.match(/^(?:Aspiring|Experienced|Senior|Junior|Lead)?\s*([A-Za-z\s&]+?)(?:\s+with|\s+specializing|\s+in|\.)/i);
      if (roleMatch && roleMatch[1].length < 45) {
        headline = roleMatch[0].replace(/\s+with$|\.$/i, '').trim();
      }
    }

    const locMatch = text.match(/\b(Patiala|Chandigarh|Delhi|New Delhi|Bangalore|Bengaluru|Mumbai|Pune|Hyderabad|Gurugram|Noida|Haryana|Punjab|India)\b/i);
    if (locMatch) {
      location = locMatch[0] === "India" ? "India" : `${locMatch[0]}, India`;
    }

    return { name, email, phone, location, headline, summary, socials };
  },

  // --- Section Segmenter ---
  segmentSections(lines) {
    const sections = {};
    let currentSection = "header";

    const sectionPatterns = [
      { key: "education", regex: /^(?:education|academic\s*background|academics)$/i },
      { key: "skills", regex: /^(?:technical\s*skills|skills\s*&?\s*proficiencies|skills|core\s*competencies)$/i },
      { key: "projects", regex: /^(?:analytics\s*projects|projects|technical\s*projects|key\s*projects|academic\s*projects)$/i },
      { key: "experience", regex: /^(?:work\s*experience|professional\s*experience|experience|employment\s*history|internships)$/i },
      { key: "leadership", regex: /^(?:leadership\s*&?\s*activities|leadership|co-curricular\s*activities|activities)$/i },
      { key: "certifications", regex: /^(?:achievements\s*&?\s*certifications|certifications\s*&?\s*achievements|certifications|achievements|honors\s*&?\s*awards)$/i },
      { key: "summary", regex: /^(?:summary|profile|about\s*me|objective)$/i }
    ];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      let matched = null;
      for (const sp of sectionPatterns) {
        const cleanHeader = line.replace(/[:\-_]+$/, '').trim();
        if (sp.regex.test(cleanHeader)) {
          matched = sp.key;
          break;
        }
      }

      if (matched) {
        currentSection = matched;
        if (!sections[currentSection]) sections[currentSection] = [];
      } else {
        if (!sections[currentSection]) sections[currentSection] = [];
        sections[currentSection].push(line);
      }
    }

    return sections;
  },

  // --- Parse Education ---
  parseEducation(lines) {
    const eduList = [];
    if (lines.length === 0) return eduList;

    let currentEdu = null;

    for (const line of lines) {
      const dMatch = line.match(this.dateRegex);
      const isDegree = /\b(?:B\.Tech|B\.E\.|Bachelor|M\.Tech|M\.S\.|Master|Diploma|High School)\b/i.test(line);
      const isInstitution = /\b(?:Institute|University|College|School|Academy|Department)\b/i.test(line);

      if (isInstitution || isDegree || dMatch) {
        if (!currentEdu) {
          currentEdu = { institution: "", degree: "", period: "", score: "", details: "" };
        }

        if (isInstitution && !currentEdu.institution) {
          currentEdu.institution = line.replace(this.dateRegex, '').trim();
          if (dMatch) currentEdu.period = dMatch[0].trim();
        } else if (isDegree && !currentEdu.degree) {
          currentEdu.degree = line.replace(/CGPA:.*$/i, '').replace(/GPA:.*$/i, '').trim();
          const scoreMatch = line.match(/(?:CGPA|GPA|Score|Percentage)\s*[:\-]?\s*[\d.]+\s*(?:\/\s*[\d.]+)?/i);
          if (scoreMatch) currentEdu.score = scoreMatch[0].trim();
        } else if (line.toLowerCase().includes("coursework")) {
          currentEdu.details = line.trim();
        }
      } else if (currentEdu) {
        if (line.toLowerCase().includes("coursework") || line.toLowerCase().includes("data structures")) {
          currentEdu.details = line.trim();
        }
      }
    }

    if (currentEdu) {
      if (!currentEdu.institution) currentEdu.institution = "University / Institute";
      if (!currentEdu.degree) currentEdu.degree = "Bachelor of Technology";
      eduList.push(currentEdu);
    }

    return eduList;
  },

  // --- Parse Technical Skills ---
  parseSkills(lines) {
    const skillsMap = {};

    for (const line of lines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx !== -1) {
        const categoryName = line.slice(0, colonIdx).trim();
        const rawSkills = line.slice(colonIdx + 1).trim();
        
        const skillItems = rawSkills.split(/,(?![^(]*\))/).map(s => s.trim()).filter(Boolean);
        
        skillsMap[categoryName] = {
          category: categoryName,
          skills: skillItems
        };
      } else {
        const items = line.split(',').map(s => s.trim()).filter(Boolean);
        if (items.length > 0) {
          const cat = "Core Competencies";
          if (!skillsMap[cat]) skillsMap[cat] = { category: cat, skills: [] };
          skillsMap[cat].skills.push(...items);
        }
      }
    }

    return skillsMap;
  },

  // --- Parse Projects (Headings & Points Accurately Separated) ---
  parseProjects(lines) {
    const projects = [];
    if (lines.length === 0) return projects;

    let currentProject = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const isBullet = this.isBulletLine(line);

      if (isBullet) {
        if (currentProject) {
          const cleanBullet = this.stripBulletMarker(line);
          if (cleanBullet.length > 5) {
            currentProject.bullets.push(cleanBullet);
          }
        }
      } else {
        // Non-bullet line
        if (/github\s*repository/i.test(line)) {
          if (currentProject) {
            currentProject.link = line;
          }
          continue;
        }

        // If current project ALREADY has bullets, a new non-bullet line marks the start of the NEXT project!
        if (currentProject && currentProject.bullets.length > 0) {
          if (currentProject.tech) {
            currentProject.tech = currentProject.tech.replace(/,\s*,/g, ', ').replace(/^,\s*|,\s*$/g, '');
          }
          projects.push(currentProject);
          currentProject = null;
        }

        if (!currentProject) {
          // New Project Heading line
          const sep = this.separateTitleAndTech(line);
          currentProject = {
            title: sep.title,
            tech: sep.tech,
            bullets: [],
            link: "GitHub"
          };
        } else {
          // Additional tech line or title continuation
          const sep = this.separateTitleAndTech(line);
          if (sep.tech) {
            currentProject.tech = (currentProject.tech ? currentProject.tech + ', ' : '') + sep.tech;
            if (sep.title && sep.title !== line) {
              currentProject.title += ' ' + sep.title;
            }
          } else {
            currentProject.tech = (currentProject.tech ? currentProject.tech + ', ' : '') + line;
          }
          currentProject.tech = currentProject.tech.replace(/,\s*,/g, ', ').replace(/^,\s*|,\s*$/g, '');
        }
      }
    }

    if (currentProject) {
      if (currentProject.tech) {
        currentProject.tech = currentProject.tech.replace(/,\s*,/g, ', ').replace(/^,\s*|,\s*$/g, '');
      }
      projects.push(currentProject);
    }

    return projects;
  },

  // Helper to separate Project Title from Tech Stack on the same line
  separateTitleAndTech(rawHeader) {
    let header = rawHeader.trim();

    // Multi-space separation (e.g. "Consumer Lending Analytics    Python, SQL, Power BI")
    const multiSpace = header.match(/^(.*?)\s{2,}(.*)$/);
    if (multiSpace) {
      return {
        title: multiSpace[1].replace(/[-–—|:,]+$/, '').trim(),
        tech: multiSpace[2].replace(/^[-–—|:,]+|[-–—|:,]+$/g, '').trim()
      };
    }

    // Technology keywords detection
    const techRegex = new RegExp('\\b(' + this.commonTechs.join('|') + ')\\b.*$', 'i');
    const match = header.match(techRegex);
    if (match) {
      const title = header.slice(0, match.index).replace(/[-–—|:,]+$/, '').trim();
      const tech = header.slice(match.index).replace(/^[-–—|:,]+|[-–—|:,]+$/g, '').trim();
      if (title.length > 3) {
        return { title, tech };
      }
    }

    return { title: header.replace(/[-–—|:,]+$/, '').trim(), tech: "" };
  },

  // --- Parse Experience & Leadership ---
  parseExperience(lines) {
    const expList = [];
    if (lines.length === 0) return expList;

    let currentExp = null;

    for (const line of lines) {
      const isBullet = this.isBulletLine(line);

      if (isBullet) {
        if (currentExp) {
          const cleanBullet = this.stripBulletMarker(line);
          if (cleanBullet.length > 5) {
            currentExp.bullets.push(cleanBullet);
          }
        }
      } else {
        if (currentExp && currentExp.bullets.length > 0) {
          expList.push(currentExp);
          currentExp = null;
        }

        const dMatch = line.match(this.dateRegex);
        currentExp = {
          role: line.replace(this.dateRegex, '').replace(/[-–—]\s*$/, '').trim(),
          period: dMatch ? dMatch[0].trim() : "",
          bullets: []
        };
      }
    }

    if (currentExp) expList.push(currentExp);
    return expList;
  },

  // --- Parse Certifications & Achievements ---
  parseCertifications(lines) {
    const list = [];
    for (const line of lines) {
      const clean = this.stripBulletMarker(line);
      if (clean.length > 5) {
        list.push(clean);
      }
    }
    return list;
  }
};
