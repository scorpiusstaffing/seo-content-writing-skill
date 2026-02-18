#!/usr/bin/env node
/**
 * SEO Content Analyzer
 * Analyzes content against SEO best practices
 * Based on aligned strategies from leading SEO experts
 */

const fs = require('fs');
const path = require('path');

class SEOAnalyzer {
  constructor(content, keyword) {
    this.content = content;
    this.keyword = keyword.toLowerCase();
    this.lines = content.split('\n');
    this.wordCount = content.split(/\s+/).filter(w => w.length > 0).length;
  }

  analyze() {
    const results = {
      overall: {
        wordCount: this.wordCount,
        keywordDensity: this.getKeywordDensity(),
        readabilityScore: this.getReadabilityScore(),
        grade: 'pending'
      },
      structure: this.analyzeStructure(),
      content: this.analyzeContentQuality(),
      seo: this.analyzeSEOELEMENTS(),
      recommendations: []
    };

    results.recommendations = this.generateRecommendations(results);
    results.overall.grade = this.calculateGrade(results);

    return results;
  }

  getKeywordDensity() {
    const words = this.content.toLowerCase().split(/\s+/);
    const keywordCount = words.filter(w => w.includes(this.keyword)).length;
    return ((keywordCount / words.length) * 100).toFixed(2);
  }

  getReadabilityScore() {
    const sentences = this.content.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = this.content.split(/\s+/).filter(w => w.length > 0);
    
    if (sentences.length === 0) return 0;
    
    const avgWordsPerSentence = words.length / sentences.length;
    
    // Simple Flesch Reading Ease approximation
    // Score 60-70 is standard, 90-100 is very easy
    const score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * this.getAvgSyllablesPerWord());
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  getAvgSyllablesPerWord() {
    const words = this.content.split(/\s+/).filter(w => w.length > 0);
    let totalSyllables = 0;
    
    words.forEach(word => {
      totalSyllables += this.countSyllables(word);
    });
    
    return words.length > 0 ? totalSyllables / words.length : 0;
  }

  countSyllables(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 3) return 1;
    
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');
    
    const matches = word.match(/[aeiouy]{1,2}/g);
    return matches ? matches.length : 1;
  }

  analyzeStructure() {
    const h1Matches = this.content.match(/^#\s+(.+)$/m);
    const h2Matches = this.content.match(/^##\s+(.+)$/gm) || [];
    const h3Matches = this.content.match(/^###\s+(.+)$/gm) || [];
    const bulletMatches = this.content.match(/^[\s]*[-*]\s+/gm) || [];
    const numberedMatches = this.content.match(/^[\s]*\d+\.[\s]+/gm) || [];
    
    const paragraphs = this.content.split('\n\n').filter(p => 
      p.trim().length > 0 && 
      !p.startsWith('#') && 
      !p.match(/^[\s]*[-*\d]/)
    );
    
    const avgParagraphLength = paragraphs.length > 0 
      ? Math.round(paragraphs.reduce((sum, p) => sum + p.split(/\s+/).length, 0) / paragraphs.length)
      : 0;

    return {
      hasH1: !!h1Matches,
      h1Text: h1Matches ? h1Matches[1] : null,
      h2Count: h2Matches.length,
      h3Count: h3Matches.length,
      bulletPoints: bulletMatches.length,
      numberedLists: numberedMatches.length,
      paragraphCount: paragraphs.length,
      avgParagraphLength,
      hasTableOfContents: this.content.toLowerCase().includes('table of contents'),
      hasFAQ: this.content.toLowerCase().includes('faq') || this.content.toLowerCase().includes('frequently asked'),
      hasComparisonTable: this.content.includes('|'),
      structureScore: this.calculateStructureScore(h2Matches.length, bulletMatches.length, paragraphs.length)
    };
  }

  calculateStructureScore(h2Count, bulletCount, paragraphCount) {
    let score = 0;
    if (h2Count >= 3) score += 25;
    if (h2Count >= 5) score += 25;
    if (bulletCount >= 5) score += 25;
    if (paragraphCount >= 5) score += 25;
    return score;
  }

  analyzeContentQuality() {
    const sentences = this.content.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = this.content.split(/\s+/).filter(w => w.length > 0);
    
    const avgSentenceLength = sentences.length > 0 ? words.length / sentences.length : 0;
    
    const longParagraphs = this.content.split('\n\n').filter(p => {
      const wordCount = p.split(/\s+/).length;
      return wordCount > 100 && !p.startsWith('#');
    }).length;

    const hasExamples = /for example|such as|instance/i.test(this.content);
    const hasData = /\d+%|\d+ percent|study|research|survey/i.test(this.content);
    const hasCTA = /(click here|learn more|get started|sign up|download|buy now)/i.test(this.content);

    return {
      sentenceCount: sentences.length,
      avgSentenceLength: Math.round(avgSentenceLength),
      longParagraphs,
      hasExamples,
      hasData,
      hasCTA,
      contentScore: this.calculateContentScore(hasExamples, hasData, hasCTA, longParagraphs)
    };
  }

  calculateContentScore(hasExamples, hasData, hasCTA, longParagraphs) {
    let score = 100;
    if (!hasExamples) score -= 20;
    if (!hasData) score -= 15;
    if (!hasCTA) score -= 10;
    if (longParagraphs > 3) score -= (longParagraphs * 5);
    return Math.max(0, score);
  }

  analyzeSEOELEMENTS() {
    const contentLower = this.content.toLowerCase();
    const keywordLower = this.keyword.toLowerCase();
    
    // Check keyword placement
    const firstParagraph = this.content.split('\n\n')[0] || '';
    const first100Words = this.content.split(/\s+/).slice(0, 100).join(' ');
    
    const keywordInH1 = this.content.match(/^#\s+(.+)$/m)?.[1]?.toLowerCase().includes(keywordLower) || false;
    const keywordInFirstParagraph = firstParagraph.toLowerCase().includes(keywordLower);
    const keywordInFirst100Words = first100Words.toLowerCase().includes(keywordLower);
    
    // Count headers with keyword
    const headersWithKeyword = (this.content.match(/^#{1,3}\s+.+$/gm) || [])
      .filter(h => h.toLowerCase().includes(keywordLower)).length;
    
    // Check for internal/external links
    const internalLinks = (this.content.match(/\[.+?\]\((?!http).+?\)/g) || []).length;
    const externalLinks = (this.content.match(/\[.+?\]\(https?:\/\/(?!voxreach).+?\)/g) || []).length;
    
    // Check for images
    const images = (this.content.match(/!\[.+?\]\(.+?\)/g) || []).length;
    const imagesWithAlt = (this.content.match(/!\[.+?\]\(.+?\)/g) || [])
      .filter(img => !img.includes('](') || img.match(/!\[.+\]\(/)).length;

    return {
      keywordDensity: this.getKeywordDensity() + '%',
      keywordInH1,
      keywordInFirstParagraph,
      keywordInFirst100Words,
      headersWithKeyword,
      internalLinks,
      externalLinks,
      images,
      imagesWithAlt,
      seoScore: this.calculateSEOScore(keywordInH1, keywordInFirstParagraph, headersWithKeyword, internalLinks, externalLinks)
    };
  }

  calculateSEOScore(inH1, inFirstPara, headersWithKeyword, internalLinks, externalLinks) {
    let score = 0;
    if (inH1) score += 25;
    if (inFirstPara) score += 25;
    if (headersWithKeyword >= 2) score += 20;
    if (internalLinks >= 2) score += 15;
    if (externalLinks >= 1) score += 15;
    return score;
  }

  generateRecommendations(results) {
    const recommendations = [];
    
    // Word count recommendations
    if (results.overall.wordCount < 1500) {
      recommendations.push({
        priority: 'high',
        category: 'Content Length',
        issue: `Word count (${results.overall.wordCount}) is below optimal range`,
        fix: 'Expand content to at least 1,500-2,000 words for competitive keywords'
      });
    }

    // Keyword density
    const density = parseFloat(results.overall.keywordDensity);
    if (density < 0.5) {
      recommendations.push({
        priority: 'high',
        category: 'Keyword Usage',
        issue: 'Keyword density is too low',
        fix: 'Naturally incorporate the keyword more throughout the content (target 1-2%)'
      });
    } else if (density > 3) {
      recommendations.push({
        priority: 'high',
        category: 'Keyword Usage',
        issue: 'Keyword density is too high (keyword stuffing)',
        fix: 'Reduce keyword usage and use more semantic/related terms'
      });
    }

    // Structure recommendations
    if (!results.structure.hasH1) {
      recommendations.push({
        priority: 'high',
        category: 'Structure',
        issue: 'Missing H1 heading',
        fix: 'Add an H1 (# Title) at the beginning of the article'
      });
    }

    if (results.structure.h2Count < 3) {
      recommendations.push({
        priority: 'medium',
        category: 'Structure',
        issue: `Only ${results.structure.h2Count} H2 sections found`,
        fix: 'Add more H2 sections to improve scannability (target 5-8)'
      });
    }

    if (results.structure.bulletPoints < 3) {
      recommendations.push({
        priority: 'medium',
        category: 'Structure',
        issue: 'Not enough bullet points',
        fix: 'Add more bullet points for better AI readability'
      });
    }

    if (!results.structure.hasComparisonTable) {
      recommendations.push({
        priority: 'low',
        category: 'Structure',
        issue: 'No comparison tables found',
        fix: 'Consider adding a comparison table (AI-friendly format)'
      });
    }

    if (!results.structure.hasFAQ) {
      recommendations.push({
        priority: 'medium',
        category: 'Content',
        issue: 'No FAQ section found',
        fix: 'Add a FAQ section to target "People Also Ask" questions'
      });
    }

    // Paragraph length
    if (results.content.longParagraphs > 0) {
      recommendations.push({
        priority: 'medium',
        category: 'Readability',
        issue: `${results.content.longParagraphs} paragraphs exceed 100 words`,
        fix: 'Break long paragraphs into smaller chunks (2-3 sentences each)'
      });
    }

    // Content quality
    if (!results.content.hasExamples) {
      recommendations.push({
        priority: 'medium',
        category: 'Content Quality',
        issue: 'No specific examples found',
        fix: 'Add real-world examples or case studies'
      });
    }

    if (!results.content.hasData) {
      recommendations.push({
        priority: 'low',
        category: 'Content Quality',
        issue: 'No data or statistics found',
        fix: 'Include relevant statistics or research data'
      });
    }

    // SEO elements
    if (!results.seo.keywordInH1) {
      recommendations.push({
        priority: 'high',
        category: 'SEO',
        issue: 'Keyword not in H1 title',
        fix: 'Include the primary keyword in your H1 heading'
      });
    }

    if (results.seo.internalLinks < 2) {
      recommendations.push({
        priority: 'medium',
        category: 'SEO',
        issue: `Only ${results.seo.internalLinks} internal links`,
        fix: 'Add 3-5 internal links to related content on your site'
      });
    }

    if (results.seo.externalLinks < 1) {
      recommendations.push({
        priority: 'low',
        category: 'SEO',
        issue: 'No external links to authoritative sources',
        fix: 'Add links to authoritative external sources'
      });
    }

    return recommendations.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  calculateGrade(results) {
    const scores = [
      results.structure.structureScore,
      results.content.contentScore,
      results.seo.seoScore
    ];
    
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    if (avgScore >= 85) return 'A';
    if (avgScore >= 70) return 'B';
    if (avgScore >= 55) return 'C';
    if (avgScore >= 40) return 'D';
    return 'F';
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.log(`
SEO Content Analyzer
Based on aligned strategies from leading SEO experts

Usage: node seo-analyzer.js <content-file> <primary-keyword>

Example: node seo-analyzer.js article.md "seo tips"
`);
    process.exit(1);
  }

  const [filePath, keyword] = args;

  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found: ${filePath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const analyzer = new SEOAnalyzer(content, keyword);
  const results = analyzer.analyze();

  // Print Report
  console.log('\n' + '='.repeat(60));
  console.log('SEO CONTENT ANALYSIS REPORT');
  console.log('='.repeat(60));
  
  console.log(`\n📊 OVERALL GRADE: ${results.overall.grade}`);
  console.log(`   Word Count: ${results.overall.wordCount.toLocaleString()}`);
  console.log(`   Keyword Density: ${results.overall.keywordDensity}%`);
  console.log(`   Readability Score: ${results.overall.readabilityScore}/100`);

  console.log('\n📋 STRUCTURE:');
  console.log(`   H1 Present: ${results.structure.hasH1 ? '✅' : '❌'}`);
  console.log(`   H2 Sections: ${results.structure.h2Count}`);
  console.log(`   H3 Sections: ${results.structure.h3Count}`);
  console.log(`   Bullet Points: ${results.structure.bulletPoints}`);
  console.log(`   Avg Paragraph Length: ${results.structure.avgParagraphLength} words`);
  console.log(`   Table of Contents: ${results.structure.hasTableOfContents ? '✅' : '❌'}`);
  console.log(`   FAQ Section: ${results.structure.hasFAQ ? '✅' : '❌'}`);
  console.log(`   Comparison Table: ${results.structure.hasComparisonTable ? '✅' : '❌'}`);

  console.log('\n📝 CONTENT QUALITY:');
  console.log(`   Total Sentences: ${results.content.sentenceCount}`);
  console.log(`   Avg Sentence Length: ${results.content.avgSentenceLength} words`);
  console.log(`   Long Paragraphs (>100 words): ${results.content.longParagraphs}`);
  console.log(`   Has Examples: ${results.content.hasExamples ? '✅' : '❌'}`);
  console.log(`   Has Data/Stats: ${results.content.hasData ? '✅' : '❌'}`);
  console.log(`   Has CTA: ${results.content.hasCTA ? '✅' : '❌'}`);

  console.log('\n🔍 SEO ELEMENTS:');
  console.log(`   Keyword in H1: ${results.seo.keywordInH1 ? '✅' : '❌'}`);
  console.log(`   Keyword in First Paragraph: ${results.seo.keywordInFirstParagraph ? '✅' : '❌'}`);
  console.log(`   Headers with Keyword: ${results.seo.headersWithKeyword}`);
  console.log(`   Internal Links: ${results.seo.internalLinks}`);
  console.log(`   External Links: ${results.seo.externalLinks}`);
  console.log(`   Images: ${results.seo.images}`);

  console.log('\n⚠️  RECOMMENDATIONS:');
  if (results.recommendations.length === 0) {
    console.log('   Great job! No critical issues found.');
  } else {
    results.recommendations.forEach((rec, i) => {
      const icon = rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🔵';
      console.log(`\n   ${icon} ${rec.category}`);
      console.log(`      Issue: ${rec.issue}`);
      console.log(`      Fix: ${rec.fix}`);
    });
  }

  console.log('\n' + '='.repeat(60));
  console.log(`Structure Score: ${results.structure.structureScore}/100`);
  console.log(`Content Score: ${results.content.contentScore}/100`);
  console.log(`SEO Score: ${results.seo.seoScore}/100`);
  console.log('='.repeat(60) + '\n');
}

main();