# SEO Content Writing Skill

A comprehensive SEO skill based on aligned strategies from leading industry experts. This skill provides tools and frameworks for creating content that ranks in both traditional Google search AND AI-powered search (ChatGPT, Perplexity, Gemini).

## 📚 Source Articles

This skill synthesizes techniques from:

1. **Nairobi Marketing** - "11 Proven Ways to Influence ChatGPT and LLMs in 2026"
2. **ProperExpression** - "Ranking in the Age of AI: LLM SEO Strategies"
3. **PubPower** - "The 2026 Guide to Writing an SEO Optimized Article"

## 🎯 Core Principles

### 1. User Intent First
- Understand what users actually want to accomplish
- Match content format to search intent
- Provide immediate answers, not fluff

### 2. Structure for AI Readability
- Clear H2/H3 headings
- Short paragraphs (2-3 sentences)
- Bullet points and numbered lists
- Distinct sections with descriptive headers

### 3. E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)
- Add first-hand experience
- Include author credentials
- Cite authoritative sources
- Provide unique insights (not just rehashing)

### 4. Information Gain
- Add analysis, not just summaries
- Include original research
- Provide actionable takeaways
- Answer follow-up questions proactively

## 🛠️ Included Tools

### 1. SEO Analyzer (`seo-analyzer.js`)
Analyzes existing content against SEO best practices.

**Usage:**
```bash
node seo-analyzer.js <content-file.md> <primary-keyword>
```

**Example:**
```bash
node seo-analyzer.js article.md "content marketing"
```

**Output:**
- Overall grade (A-F)
- Word count and keyword density
- Structure analysis (headings, lists, paragraphs)
- Content quality metrics
- SEO elements check
- Prioritized recommendations

### 2. SEO Content Generator (`seo-generator.js`)
Generates SEO-optimized article outlines.

**Usage:**
```bash
node seo-generator.js <keyword> [options]
```

**Examples:**
```bash
# Basic usage
node seo-generator.js "content marketing"

# With options
node seo-generator.js "content marketing" --words 2500 --tone professional --audience "small business owners"

# Exclude FAQ and comparison
node seo-generator.js "content marketing" --no-faq --no-compare
```

**Options:**
- `--words <number>` - Target word count (default: 2000)
- `--no-faq` - Exclude FAQ section
- `--no-compare` - Exclude comparison section
- `--tone <tone>` - Content tone (professional|casual|technical)
- `--audience <type>` - Target audience description

## 📋 The 10-Point SEO Checklist

1. **Smart Keyword Strategy**
   - Primary keyword in title and first paragraph
   - Secondary keywords throughout
   - Semantic keywords for context
   - Long-tail variations

2. **Magnetic Headlines**
   - Include primary keyword near beginning
   - Use power words
   - Add numbers when applicable
   - Keep under 60 characters

3. **Clean URLs**
   - Include primary keyword
   - Short and descriptive
   - Use hyphens, not underscores

4. **Meta Description**
   - Include primary keyword
   - Compelling call-to-action
   - Under 160 characters

5. **Logical Structure**
   - H1: Main title
   - H2: Main sections (5-8 recommended)
   - H3: Subsections
   - Table of Contents for long articles

6. **High-Value Content**
   - 2,000-3,500 words for competitive keywords
   - Information-dense paragraphs
   - Real-world examples
   - Regular updates

7. **Visual Optimization**
   - Compressed images (WebP preferred)
   - Descriptive alt text
   - Schema markup
   - Comparison tables

8. **Strategic Linking**
   - 3-5 internal links
   - External links to authoritative sources
   - Descriptive anchor text

9. **Page Speed**
   - Optimize images
   - Minimize JavaScript
   - Target <3 second load time

10. **Mobile-First Experience**
    - Responsive design
    - Readable font sizes
    - No intrusive popups

## 🤖 AI-Specific Optimization (GEO)

### Writing for AI Readability
- Clear structure with distinct sections
- Direct answers in first paragraph
- Bullet points for easy extraction
- Comparison tables
- FAQ sections
- Short paragraphs

### Combat "Lost in the Middle"
- Critical information at the beginning
- Progressive disclosure
- Summarize key points at section starts

### Strategic FAQs
- Research "People Also Ask" questions
- Format as Q&A pairs
- Include keyword variations

## 📝 Content Templates

### Template 1: Ultimate Guide
```
H1: The Ultimate Guide to [Topic]: [Number] Proven Strategies
├── Introduction (immediate answer)
├── Table of Contents
├── What is [Topic]?
├── Why [Topic] Matters
├── [Number] Proven Strategies
│   ├── Strategy 1
│   ├── Strategy 2
│   └── ...
├── Common Mistakes to Avoid
├── Advanced Tips
├── FAQ
└── Conclusion (CTA)
```

### Template 2: Comparison Article
```
H1: [Option A] vs [Option B]: Which is Better for [Use Case]?
├── Introduction (direct comparison)
├── Quick Comparison Table
├── What is [Option A]?
├── What is [Option B]?
├── Feature Comparison (detailed table)
├── Pros and Cons
├── Which Should You Choose?
├── FAQ
└── Conclusion
```

### Template 3: How-To Guide
```
H1: How to [Achieve Result]: A Step-by-Step Guide
├── Introduction (benefit + what they'll learn)
├── What You'll Need
├── Step 1: [Action]
├── Step 2: [Action]
├── Step 3: [Action]
├── Common Problems and Solutions
├── Pro Tips
├── FAQ
└── Conclusion (CTA)
```

## 🔄 Content Creation Workflow

### Step 1: Search Intent Research
1. Search target keyword on Google
2. Analyze top 3 results
3. Check "People Also Ask"
4. Review related searches
5. Identify content gaps

### Step 2: Build the Outline
1. Create H2 sections based on intent
2. Plan keyword placement
3. Identify table opportunities
4. Plan FAQ questions
5. Note linking opportunities

### Step 3: Write with Intent
1. Introduction: Answer in 2-3 sentences
2. Body: Follow outline, short paragraphs
3. Examples: Every 300-400 words
4. Tables: For comparisons
5. FAQ: 5-10 related questions

### Step 4: Optimize
1. Meta title and description
2. Image optimization
3. Internal links
4. External authoritative links
5. Check keyword density (1-2%)

### Step 5: Polish and Monitor
1. Read aloud
2. Mobile preview
3. Page speed test
4. Publish and submit to GSC
5. Monitor and update

## 📊 Measuring Success

### Traditional SEO Metrics
- Organic traffic growth
- Keyword rankings
- Click-through rate (CTR)
- Bounce rate
- Time on page

### AI Search Metrics
- Brand mentions in ChatGPT/Perplexity
- Citations in AI overviews
- Referral traffic from AI platforms
- Position in AI-generated answers

## ⚠️ Common Mistakes to Avoid

1. Keyword stuffing (>3% density)
2. Walls of text (no structure)
3. Generic content (no unique insights)
4. Ignoring search intent
5. No clear structure
6. Missing CTAs
7. Stale content (no updates)
8. Poor mobile experience
9. Slow loading pages
10. No internal linking

## 🚀 Quick Start

1. **Generate an outline:**
   ```bash
   node seo-generator.js "your keyword here"
   ```

2. **Write content following the outline**

3. **Analyze your content:**
   ```bash
   node seo-analyzer.js your-article.md "your keyword here"
   ```

4. **Fix recommendations and publish**

## 📖 Additional Resources

See `SKILL.md` for the complete SEO framework with detailed explanations of each strategy.

## 📝 License

MIT License - Feel free to use and modify for your projects.