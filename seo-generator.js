#!/usr/bin/env node
/**
 * SEO Content Generator
 * Generates SEO-optimized article outlines and content
 * Based on aligned strategies from leading SEO experts
 */

const fs = require('fs');
const path = require('path');

class SEOContentGenerator {
  constructor(keyword, options = {}) {
    this.keyword = keyword;
    this.options = {
      wordCount: options.wordCount || 2000,
      includeFAQ: options.includeFAQ !== false,
      includeComparison: options.includeComparison !== false,
      tone: options.tone || 'professional',
      targetAudience: options.targetAudience || 'business professionals',
      ...options
    };
  }

  generateOutline() {
    const outline = {
      title: this.generateTitle(),
      metaDescription: this.generateMetaDescription(),
      url: this.generateURL(),
      sections: [
        {
          type: 'introduction',
          heading: null,
          content: this.generateIntroductionPrompt()
        },
        {
          type: 'h2',
          heading: `What is ${this.capitalizeKeyword()}?`,
          content: `Define ${this.keyword} in simple terms. Explain the concept clearly.`
        },
        {
          type: 'h2',
          heading: `Why ${this.capitalizeKeyword()} Matters`,
          content: `Explain the benefits and importance of ${this.keyword} for ${this.options.targetAudience}.`
        },
        {
          type: 'h2',
          heading: `The Complete Guide to ${this.capitalizeKeyword()}`,
          subsections: this.generateMainSections()
        }
      ]
    };

    if (this.options.includeComparison) {
      outline.sections.push({
        type: 'h2',
        heading: `${this.capitalizeKeyword()} vs Alternatives`,
        content: 'Include a comparison table with key differences.'
      });
    }

    if (this.options.includeFAQ) {
      outline.sections.push({
        type: 'h2',
        heading: 'Frequently Asked Questions',
        subsections: this.generateFAQs()
      });
    }

    outline.sections.push({
      type: 'conclusion',
      heading: 'Conclusion',
      content: this.generateConclusionPrompt()
    });

    return outline;
  }

  generateTitle() {
    const templates = [
      `The Ultimate Guide to ${this.capitalizeKeyword()}: 10 Proven Strategies`,
      `${this.capitalizeKeyword()}: The Complete Guide for ${this.capitalize(this.options.targetAudience)}`,
      `How to Master ${this.capitalizeKeyword()}: A Step-by-Step Guide`,
      `10 Essential ${this.capitalizeKeyword()} Tips That Actually Work`,
      `The Beginner's Guide to ${this.capitalizeKeyword()}: Everything You Need to Know`
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }

  generateMetaDescription() {
    return `Discover proven ${this.keyword} strategies that drive results. Learn how to implement ${this.keyword} effectively and achieve your goals. Complete guide with actionable tips.`;
  }

  generateURL() {
    return `/${this.keyword.toLowerCase().replace(/\s+/g, '-')}-guide`;
  }

  generateIntroductionPrompt() {
    return `Write a 2-3 sentence introduction that:
1. Immediately answers what ${this.keyword} is
2. Explains why it matters to ${this.options.targetAudience}
3. Sets up the promise of the article (what they'll learn)

Use the primary keyword "${this.keyword}" naturally in the first sentence.`;
  }

  generateMainSections() {
    const sectionCount = Math.floor(this.options.wordCount / 400);
    const sections = [];

    for (let i = 1; i <= Math.min(sectionCount, 8); i++) {
      sections.push({
        type: 'h3',
        heading: `${i}. ${this.generateSectionTitle(i)}`,
        content: this.generateSectionContentPrompt(i)
      });
    }

    return sections;
  }

  generateSectionTitle(index) {
    const templates = [
      `Understanding ${this.capitalizeKeyword()} Fundamentals`,
      `Key Benefits of ${this.capitalizeKeyword()}`,
      `How to Implement ${this.capitalizeKeyword()}`,
      `Best Practices for ${this.capitalizeKeyword()}`,
      `Common ${this.capitalizeKeyword()} Mistakes to Avoid`,
      `Advanced ${this.capitalizeKeyword()} Strategies`,
      `Measuring ${this.capitalizeKeyword()} Success`,
      `Tools and Resources for ${this.capitalizeKeyword()}`
    ];
    return templates[index - 1] || `Strategy ${index} for ${this.capitalizeKeyword()}`;
  }

  generateSectionContentPrompt(index) {
    const prompts = [
      `Explain the core concepts of ${this.keyword}. Use simple language. Include a real-world example.`,
      `List 3-5 specific benefits of ${this.keyword} with brief explanations for each.`,
      `Provide a step-by-step process for implementing ${this.keyword}. Use bullet points for clarity.`,
      `List 5 best practices for ${this.keyword}. Make each actionable and specific.`,
      `Identify 3-5 common mistakes people make with ${this.keyword} and how to avoid them.`,
      `Share 2-3 advanced techniques for ${this.keyword} that go beyond the basics.`,
      `Explain how to track and measure success with ${this.keyword}. Include key metrics.`,
      `Recommend 3-5 useful tools or resources for ${this.keyword} with brief descriptions.`
    ];
    return prompts[index - 1] || `Write about aspect ${index} of ${this.keyword}`;
  }

  generateFAQs() {
    const faqs = [
      {
        question: `What is ${this.keyword}?`,
        answer: `Brief, clear definition of ${this.keyword}.`
      },
      {
        question: `Why is ${this.keyword} important?`,
        answer: `Explain the key benefits and impact of ${this.keyword}.`
      },
      {
        question: `How do I get started with ${this.keyword}?`,
        answer: `Provide 2-3 first steps for beginners.`
      },
      {
        question: `What are the best ${this.keyword} strategies?`,
        answer: `List the top 2-3 strategies with brief explanations.`
      },
      {
        question: `How long does ${this.keyword} take to work?`,
        answer: `Provide realistic timeline expectations.`
      }
    ];

    return faqs.map(faq => ({
      type: 'faq',
      question: faq.question,
      answer: faq.answer
    }));
  }

  generateConclusionPrompt() {
    return `Write a conclusion that:
1. Summarizes the key points about ${this.keyword}
2. Reiterates the main benefits
3. Includes a clear call-to-action (what should they do next?)

Keep it to 2-3 paragraphs.`;
  }

  capitalizeKeyword() {
    return this.keyword.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  capitalize(text) {
    return text.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  generateMarkdownOutline() {
    const outline = this.generateOutline();
    let markdown = `# ${outline.title}\n\n`;
    markdown += `**Meta Description:** ${outline.metaDescription}\n\n`;
    markdown += `**URL:** ${outline.url}\n\n`;
    markdown += `**Target Word Count:** ${this.options.wordCount}\n\n`;
    markdown += `---\n\n`;

    outline.sections.forEach((section, index) => {
      if (section.type === 'introduction') {
        markdown += `## Introduction\n\n`;
        markdown += `**Prompt:** ${section.content}\n\n`;
      } else if (section.type === 'conclusion') {
        markdown += `## ${section.heading}\n\n`;
        markdown += `**Prompt:** ${section.content}\n\n`;
      } else if (section.type === 'h2') {
        markdown += `## ${section.heading}\n\n`;
        if (section.content) {
          markdown += `**Prompt:** ${section.content}\n\n`;
        }
        
        if (section.subsections) {
          section.subsections.forEach(sub => {
            if (sub.type === 'h3') {
              markdown += `### ${sub.heading}\n\n`;
              markdown += `**Prompt:** ${sub.content}\n\n`;
            } else if (sub.type === 'faq') {
              markdown += `**Q: ${sub.question}**\n\n`;
              markdown += `**A:** ${sub.answer}\n\n`;
            }
          });
        }
      }
    });

    markdown += `---\n\n`;
    markdown += `## SEO Checklist\n\n`;
    markdown += this.generateSEOChecklist();

    return markdown;
  }

  generateSEOChecklist() {
    return `- [ ] Primary keyword "${this.keyword}" in H1
- [ ] Primary keyword in first paragraph
- [ ] Primary keyword in at least 2 H2 headings
- [ ] 3-5 secondary keywords naturally integrated
- [ ] Word count: ${this.options.wordCount}+ words
- [ ] At least 5 H2 sections
- [ ] Bullet points for scannability
- [ ] ${this.options.includeComparison ? 'Comparison table included' : 'Comparison table (optional)'}
- [ ] ${this.options.includeFAQ ? 'FAQ section with 5+ questions' : 'FAQ section (optional)'}
- [ ] 3-5 internal links
- [ ] 2-3 external links to authoritative sources
- [ ] Images with descriptive alt text
- [ ] Meta title under 60 characters
- [ ] Meta description under 160 characters
- [ ] Clear CTA in conclusion`;
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);
  
  if (args.length < 1) {
    console.log(`
SEO Content Generator
Based on aligned strategies from leading SEO experts

Usage: node seo-generator.js <keyword> [options]

Options:
  --words <number>     Target word count (default: 2000)
  --no-faq            Exclude FAQ section
  --no-compare        Exclude comparison section
  --tone <tone>       Content tone (professional|casual|technical)
  --audience <type>   Target audience description

Example: node seo-generator.js "content marketing" --words 2500 --tone professional
`);
    process.exit(1);
  }

  const keyword = args[0];
  const options = {};

  // Parse options
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--words' && args[i + 1]) {
      options.wordCount = parseInt(args[i + 1]);
      i++;
    } else if (args[i] === '--no-faq') {
      options.includeFAQ = false;
    } else if (args[i] === '--no-compare') {
      options.includeComparison = false;
    } else if (args[i] === '--tone' && args[i + 1]) {
      options.tone = args[i + 1];
      i++;
    } else if (args[i] === '--audience' && args[i + 1]) {
      options.targetAudience = args[i + 1];
      i++;
    }
  }

  const generator = new SEOContentGenerator(keyword, options);
  const outline = generator.generateMarkdownOutline();

  // Save to file
  const filename = `${keyword.toLowerCase().replace(/\s+/g, '-')}-outline.md`;
  fs.writeFileSync(filename, outline);

  console.log('\n' + '='.repeat(60));
  console.log('SEO CONTENT OUTLINE GENERATED');
  console.log('='.repeat(60));
  console.log(`\nKeyword: ${keyword}`);
  console.log(`Target Word Count: ${options.wordCount || 2000}`);
  console.log(`Tone: ${options.tone || 'professional'}`);
  console.log(`Target Audience: ${options.targetAudience || 'business professionals'}`);
  console.log(`\nOutline saved to: ${filename}`);
  console.log('\n' + '='.repeat(60));
  console.log(outline);
}

main();