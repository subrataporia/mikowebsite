(() => {
    // Sample articles used by the blog listing. Replace the copy with published content when available.
    const posts = [
        {
            slug: 'digital-product-roadmap',
            title: 'How to turn a product idea into a clear digital roadmap',
            category: 'Strategy',
            categoryKey: 'strategy',
            date: '2026-04-18',
            dateLabel: 'April 18, 2026',
            views: 1250,
            image: 'assets/images/Planning & Strategy.jpg',
            imageAlt: 'Team planning a digital product strategy',
            intro: 'A useful product roadmap connects an ambitious idea to the real problems, people and decisions that shape its first release.',
            sections: [
                {
                    id: 'define-the-problem',
                    title: 'Define the problem first',
                    paragraphs: [
                        'Start by describing the problem your product will solve and who experiences it. A clear problem statement gives your team a shared direction before you commit to features or technology.',
                        'Write down the outcome you want to improve and the assumptions that still need to be tested. This makes it easier to decide what matters most.'
                    ]
                },
                {
                    id: 'understand-your-users',
                    title: 'Understand your users',
                    paragraphs: [
                        'Talk to the people who will use the product and observe how they handle the task today. Look for repeated frustrations, workarounds and moments where information gets lost.',
                        'Use those findings to describe a few important user journeys. They will help your team design around real needs instead of a long list of assumptions.'
                    ]
                },
                {
                    id: 'prioritise-the-first-release',
                    title: 'Prioritise the first release',
                    paragraphs: [
                        'Choose the smallest set of capabilities that can deliver a useful outcome. Compare ideas by their value to users, the effort involved and the risks they reduce.',
                        'Keep a separate list of future ideas so the initial scope remains focused while the team continues to learn.'
                    ]
                },
                {
                    id: 'plan-milestones',
                    title: 'Turn the plan into milestones',
                    paragraphs: [
                        'Break the work into clear milestones for discovery, design, development, testing and launch. Give each milestone an owner and a way to review progress.',
                        'A roadmap is a guide, not a fixed promise. Revisit it as feedback arrives and adjust priorities when you learn something new.'
                    ]
                }
            ]
        },
        {
            slug: 'scalable-web-applications',
            title: 'Building web applications that stay fast as your business grows',
            category: 'Engineering',
            categoryKey: 'engineering',
            date: '2026-04-11',
            dateLabel: 'April 11, 2026',
            views: 980,
            image: 'assets/images/Development.jpg',
            imageAlt: 'Developer working on a web application',
            intro: 'A fast application starts with thoughtful choices and continues to improve as the team measures how people actually use it.',
            sections: [
                {
                    id: 'set-performance-goals',
                    title: 'Set practical performance goals',
                    paragraphs: [
                        'Identify the pages and actions that matter most to your users, then decide what a responsive experience should feel like for those tasks.',
                        'Test on realistic devices and connections rather than relying only on a fast development machine.'
                    ]
                },
                {
                    id: 'build-for-change',
                    title: 'Build for change',
                    paragraphs: [
                        'Keep responsibilities clear between the interface, application logic and data. A modular approach makes it easier to improve one part without disrupting the rest.',
                        'Choose tools that fit the current product and team, while leaving room to evolve as requirements become clearer.'
                    ]
                },
                {
                    id: 'measure-and-improve',
                    title: 'Measure and improve',
                    paragraphs: [
                        'Monitor real loading and interaction times, and investigate the slowest journeys first. Optimising images, reducing unnecessary work and improving queries can often make a noticeable difference.',
                        'Review performance after major changes so improvements remain part of the normal delivery process.'
                    ]
                },
                {
                    id: 'prepare-for-growth',
                    title: 'Prepare for growth',
                    paragraphs: [
                        'Plan for increases in traffic, data and team size with appropriate monitoring, backups and capacity reviews.',
                        'Scale the parts that evidence shows are under pressure, and keep the experience reliable as the business grows.'
                    ]
                }
            ]
        },
        {
            slug: 'business-software-design',
            title: 'Design decisions that make business software easier to use',
            category: 'Design',
            categoryKey: 'design',
            date: '2026-04-04',
            dateLabel: 'April 4, 2026',
            views: 764,
            image: 'assets/images/UI_UX Design.jpg',
            imageAlt: 'Designer creating an intuitive user interface',
            intro: 'Good business software makes frequent tasks easier, helps people understand their options and supports them when something goes wrong.',
            sections: [
                {
                    id: 'learn-the-workflow',
                    title: 'Learn the real workflow',
                    paragraphs: [
                        'Begin by understanding the work people do, including the steps that happen outside the software. Short interviews and observation can reveal the context behind each screen.',
                        'Map the most frequent tasks and the information people need to complete them confidently.'
                    ]
                },
                {
                    id: 'simplify-important-tasks',
                    title: 'Simplify important tasks',
                    paragraphs: [
                        'Make common actions easy to find and group related information together. Use clear labels and sensible defaults so users do not have to remember unnecessary details.',
                        'Give useful feedback after an action and explain how to recover when an error occurs.'
                    ]
                },
                {
                    id: 'design-for-accessibility',
                    title: 'Design for accessibility',
                    paragraphs: [
                        'Use readable text, sufficient contrast, descriptive labels and controls that work with a keyboard. Do not rely on colour alone to communicate an important state.',
                        'Include accessibility checks throughout the design and development process rather than treating them as a final step.'
                    ]
                },
                {
                    id: 'improve-with-feedback',
                    title: 'Improve with feedback',
                    paragraphs: [
                        'Test important workflows with the people who use them. Note where they hesitate, make mistakes or need extra explanation.',
                        'Use that evidence to improve the experience in small, measurable iterations.'
                    ]
                }
            ]
        },
        {
            slug: 'quality-assurance-launch',
            title: 'Quality assurance practices that protect your product launch',
            category: 'Quality',
            categoryKey: 'quality',
            date: '2026-03-28',
            dateLabel: 'March 28, 2026',
            views: 532,
            image: 'assets/images/Quality Assurance.jpg',
            imageAlt: 'Quality assurance specialist reviewing software',
            intro: 'A reliable launch depends on clear expectations, careful testing and a team that makes quality part of every stage of delivery.',
            sections: [
                {
                    id: 'plan-quality-early',
                    title: 'Plan quality early',
                    paragraphs: [
                        'Agree on what success looks like before development begins. Document important user journeys, expected outcomes and the risks that need special attention.',
                        'Review acceptance criteria with the people who will design, build and use the product.'
                    ]
                },
                {
                    id: 'test-critical-flows',
                    title: 'Test critical flows',
                    paragraphs: [
                        'Check the actions users rely on most, including common error paths and different screen sizes. Give particular attention to data entry, permissions and integrations.',
                        'Keep a clear record of issues and retest fixes before they are included in a release.'
                    ]
                },
                {
                    id: 'automate-repeatable-checks',
                    title: 'Automate repeatable checks',
                    paragraphs: [
                        'Automate stable checks that need to run often, while using exploratory testing to investigate unexpected behaviour and usability problems.',
                        'Keep the test suite useful and maintainable so it gives the team confidence rather than unnecessary noise.'
                    ]
                },
                {
                    id: 'prepare-for-release',
                    title: 'Prepare for release',
                    paragraphs: [
                        'Review unresolved issues, deployment steps and a recovery plan before launch. Make sure the right people know how to monitor the product and respond to problems.',
                        'After release, use feedback and monitoring to prioritise the next improvements.'
                    ]
                }
            ]
        }
    ];

    const root = document.querySelector('[data-blog-detail]');
    if (!root) return;

    const slug = new URLSearchParams(window.location.search).get('post');
    const post = slug ? posts.find((item) => item.slug === slug) : posts[0];
    const layout = root.querySelector('[data-post-layout]');
    const notFound = root.querySelector('[data-post-not-found]');

    if (!post) {
        layout.classList.add('hidden');
        notFound.classList.remove('hidden');
        document.title = 'Article not found | Miko Software Services LLP';
        return;
    }

    document.title = `${post.title} | Miko Software Services LLP`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = post.intro;

    root.querySelector('[data-post-title]').textContent = post.title;
    root.querySelector('[data-post-intro]').textContent = post.intro;
    root.querySelector('[data-post-views]').textContent = `${post.views.toLocaleString('en-US')} views`;
    root.querySelector('[data-post-category]').textContent = post.category;
    root.querySelector('[data-post-category]').href = `blog.html?category=${encodeURIComponent(post.categoryKey)}#all-articles`;
    const date = root.querySelector('[data-post-date]');
    date.dateTime = post.date;
    date.textContent = post.dateLabel;
    const image = root.querySelector('[data-post-image]');
    image.src = post.image;
    image.alt = post.imageAlt;

    const body = root.querySelector('[data-post-sections]');
    const toc = root.querySelector('[data-post-toc]');
    body.replaceChildren();
    toc.replaceChildren();
    post.sections.forEach((section) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${section.id}`;
        link.className = 'block text-sm leading-6 text-slate-600 transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary';
        link.textContent = section.title;
        item.appendChild(link);
        toc.appendChild(item);

        const sectionElement = document.createElement('section');
        sectionElement.id = section.id;
        sectionElement.className = 'scroll-mt-24';
        const heading = document.createElement('h2');
        heading.className = 'text-2xl font-bold leading-tight text-slate-900 sm:text-3xl';
        heading.textContent = section.title;
        sectionElement.appendChild(heading);
        section.paragraphs.forEach((text) => {
            const paragraph = document.createElement('p');
            paragraph.className = 'mt-4 text-base leading-8 text-slate-600 sm:text-lg';
            paragraph.textContent = text;
            sectionElement.appendChild(paragraph);
        });
        body.appendChild(sectionElement);
    });

    const relatedList = root.querySelector('[data-related-posts]');
    const related = posts
        .filter((item) => item.slug !== post.slug)
        .sort((a, b) => Number(b.categoryKey === post.categoryKey) - Number(a.categoryKey === post.categoryKey) || Date.parse(b.date) - Date.parse(a.date))
        .slice(0, 3);
    relatedList.replaceChildren();
    related.forEach((item) => {
        const listItem = document.createElement('li');
        const link = document.createElement('a');
        link.href = `blog-details.html?post=${encodeURIComponent(item.slug)}`;
        link.className = 'group flex gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary';
        const thumbnail = document.createElement('img');
        thumbnail.src = item.image;
        thumbnail.alt = '';
        thumbnail.loading = 'lazy';
        thumbnail.className = 'h-20 w-24 shrink-0 object-cover';
        const content = document.createElement('div');
        const heading = document.createElement('h3');
        heading.className = 'text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-secondary';
        heading.textContent = item.title;
        const published = document.createElement('time');
        published.dateTime = item.date;
        published.className = 'mt-2 block text-xs text-slate-500';
        published.textContent = item.dateLabel;
        content.append(heading, published);
        link.append(thumbnail, content);
        listItem.appendChild(link);
        relatedList.appendChild(listItem);
    });

    const pageUrl = new URL(window.location.href);
    pageUrl.hash = '';
    const shareUrl = pageUrl.href;
    const encodedUrl = encodeURIComponent(shareUrl);
    const shareLinks = {
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodedUrl}`
    };
    root.querySelectorAll('[data-share-link]').forEach((link) => {
        link.href = shareLinks[link.dataset.shareLink];
    });

    const copyButton = root.querySelector('[data-copy-link]');
    const shareStatus = root.querySelector('[data-share-status]');
    copyButton.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(shareUrl);
            } else {
                const input = document.createElement('textarea');
                input.value = shareUrl;
                input.setAttribute('readonly', '');
                input.style.position = 'fixed';
                input.style.left = '-9999px';
                document.body.appendChild(input);
                input.select();
                let copied;
                try {
                    copied = document.execCommand('copy');
                } finally {
                    input.remove();
                }
                if (!copied) throw new Error('Copy not available');
            }
            shareStatus.textContent = 'Link copied to clipboard.';
        } catch (_) {
            shareStatus.textContent = 'Unable to copy. Please copy the link from your browser address bar.';
        }
    });
})();
