import * as fs from 'fs';
import * as path from 'path';

interface Section {
    title: string;
    content: string;
    slug: string;
    subsections: Section[];
    link?: string;
}

const GITHUB_REPO_URL = 'https://github.com/JunnDung/unity-cheat-sheet-vietnamese/tree/main';

function slugify(text: string): string {
    if (text.includes('http')) {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }

    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'd')
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function docsifyAnchor(text: string): string {
    return text
        .trim()
        .toLowerCase()
        .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function extractSectionContent(content: string, section: Section): void {
    const lines = content.split(/\r?\n/);
    let inSection = false;
    const sectionContent: string[] = [];
    let inCodeBlock = false;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line.startsWith('```')) {
            inCodeBlock = !inCodeBlock;
            if (inSection) {
                sectionContent.push(line);
            }
            continue;
        }

        if (!inCodeBlock) {
            const headerMatch = line.match(/^(#{2,4})\s+(.+)$/);
            if (headerMatch) {
                const level = headerMatch[1].length;
                const title = headerMatch[2].replace(/\[(.*?)\]\(.*?\)/, '$1').trim();

                if (title === section.title) {
                    inSection = true;
                    continue;
                } else if (inSection && level <= 3) {
                    break;
                }
            }
        }

        if (inSection) {
            sectionContent.push(line);
        }
    }

    section.content = sectionContent.join('\n').trim();
}

function parseMarkdownTree(content: string): Section[] {
    const lines = content.split(/\r?\n/);
    const sections: Section[] = [];
    let currentSection: Section | null = null;
    let inTableOfContents = false;

    for (const line of lines) {
        if (line.trim() === '## Mục lục' || line.trim() === '## Table of Contents') {
            inTableOfContents = true;
            continue;
        }

        if (inTableOfContents) {
            if (line.startsWith('##') || line.trim() === '---') {
                inTableOfContents = false;
                continue;
            }

            if (line.trim().startsWith('-')) {
                const indentLevel = line.search(/[^ ]/) / 2;
                const match = line.match(/- \[(.*?)\]\((.*?)\)/) || line.match(/- (.*)/);

                if (match) {
                    const title = match[1];
                    const link = match[2];

                    const section: Section = {
                        title,
                        content: '',
                        slug: slugify(title),
                        subsections: [],
                        link
                    };

                    if (indentLevel === 0) {
                        sections.push(section);
                        currentSection = section;
                    } else if (indentLevel === 1 && currentSection) {
                        currentSection.subsections.push(section);
                    }
                }
            }
        }
    }

    sections.forEach(section => {
        extractSectionContent(content, section);
        section.subsections.forEach(subsection => {
            extractSectionContent(content, subsection);
        });
    });

    return sections;
}

function adjustPatternLinks(content: string): string {
    return content.replace(
        /\[([^\]]+)\]\(Patterns\/([^)]+)\)/g,
        (_match, text, patternPath) => `[${text}](${GITHUB_REPO_URL}/Patterns/${patternPath})`
    );
}

function contentHasChanged(existingContent: string, newContent: string): boolean {
    const normalizeContent = (value: string) => value.replace(/\r\n/g, '\n').trim();
    return normalizeContent(existingContent) !== normalizeContent(newContent);
}

function writeFileIfChanged(filePath: string, newContent: string): void {
    try {
        let shouldWrite = true;
        if (fs.existsSync(filePath)) {
            const existingContent = fs.readFileSync(filePath, 'utf8');
            shouldWrite = contentHasChanged(existingContent, newContent);
        }

        if (shouldWrite) {
            fs.writeFileSync(filePath, newContent, 'utf8');
        }
    } catch (error) {
        console.error(`Error handling file ${filePath}:`, error);
    }
}

function generateSidebar(sections: Section[]): string {
    let content = '<!-- docs/_sidebar.md -->\n\n';
    content += '* [Trang chủ](README.md)\n\n';

    sections.forEach(section => {
        content += `* ${section.title}\n`;
        section.subsections.forEach(subsection => {
            content += `  * [${subsection.title}](${section.slug}/${subsection.slug}.md)\n`;

            const headings = subsection.content.match(/^####\s+(.+)$/gm);
            if (headings) {
                headings.forEach(heading => {
                    const title = heading.replace('#### ', '').trim();
                    const anchor = docsifyAnchor(title);
                    content += `    * [${title}](${section.slug}/${subsection.slug}.md#${anchor})\n`;
                });
            }
        });
    });

    return content;
}

function generateMainReadme(sections: Section[]): string {
    let content = '# Unity Cheat Sheet (Tiếng Việt)\n\n';
    content += 'Hướng dẫn toàn diện về Unity 6, C#, mẫu thiết kế và thực hành phát triển game.\n\n';
    content += '## Mục lục\n\n';

    sections.forEach(section => {
        content += `### ${section.title}\n\n`;
        section.subsections.forEach(subsection => {
            content += `- [${subsection.title}](${section.slug}/${subsection.slug}.md)\n`;
        });
        content += '\n';
    });

    return content;
}

function generateDocsifyFiles(sections: Section[]): void {
    const baseDir = path.join(__dirname, '..');

    sections.forEach(section => {
        const sectionDir = path.join(baseDir, section.slug);
        if (!fs.existsSync(sectionDir)) {
            fs.mkdirSync(sectionDir, { recursive: true });
        }

        section.subsections.forEach(subsection => {
            let content = `# ${subsection.title}\n\n`;
            if (subsection.content) {
                content += `${adjustPatternLinks(subsection.content)}\n\n`;
            }
            writeFileIfChanged(path.join(sectionDir, `${subsection.slug}.md`), content);
        });
    });

    writeFileIfChanged(path.join(baseDir, '_sidebar.md'), generateSidebar(sections));
    writeFileIfChanged(path.join(baseDir, 'README.md'), generateMainReadme(sections));
}

if (require.main === module) {
    const readmePath = path.join(__dirname, '..', '..', 'README.md');
    const content = fs.readFileSync(readmePath, 'utf-8');
    const sections = parseMarkdownTree(content);
    generateDocsifyFiles(sections);
}
