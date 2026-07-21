/* ============================================
   AI TOOLS EXPLORER — MAIN JAVASCRIPT
   ============================================ */

// ========== STATE ==========
let currentPlan = 'free'; // 'free' | 'paid'
let currentCategory = '';
let currentTools = [];
let filteredTools = [];

// ========== CATEGORIES ==========
const CATEGORIES = [
  { id: 'app-making', name: 'App Making & Development', icon: '💻', desc: 'Build apps with AI assistance', gradient: 'linear-gradient(135deg,#7c3aed,#06b6d4)' },
  { id: 'image-video', name: 'Image & Video Editing', icon: '🎨', desc: 'Create stunning visuals with AI', gradient: 'linear-gradient(135deg,#ec4899,#f59e0b)' },
  { id: 'writing', name: 'Writing & Content', icon: '✍️', desc: 'AI-powered text and copywriting', gradient: 'linear-gradient(135deg,#06b6d4,#10b981)' },
  { id: 'chatbots', name: 'Chatbots & Assistants', icon: '🤖', desc: 'Conversational AI tools', gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  { id: 'music-audio', name: 'Music & Audio', icon: '🎵', desc: 'Generate music and speech with AI', gradient: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
  { id: 'design', name: 'Design & Art', icon: '🎭', desc: 'AI-assisted creative design', gradient: 'linear-gradient(135deg,#06b6d4,#7c3aed)' },
  { id: 'productivity', name: 'Productivity & Workflow', icon: '⚡', desc: 'Automate and optimize your work', gradient: 'linear-gradient(135deg,#10b981,#06b6d4)' },
  { id: 'marketing', name: 'Marketing & SEO', icon: '📈', desc: 'Grow your business with AI', gradient: 'linear-gradient(135deg,#f59e0b,#ec4899)' },
  { id: 'education', name: 'Education & Research', icon: '🎓', desc: 'Learn and discover with AI', gradient: 'linear-gradient(135deg,#7c3aed,#10b981)' },
  { id: 'data', name: 'Data & Analytics', icon: '📊', desc: 'Analyze and visualize data', gradient: 'linear-gradient(135deg,#06b6d4,#ec4899)' },
];

// ========== AI TOOLS DATABASE ==========
const TOOLS_DB = [

  /* ─── APP MAKING & DEVELOPMENT ─── */
  {
    id: 'cursor', name: 'Cursor', category: 'app-making', plan: 'paid',
    icon: '🖱️', rating: 4.9, ratingCount: 12400, url: 'https://cursor.sh',
    desc: 'AI-first code editor built on VS Code with GPT-4 integration for intelligent code completion, generation, and refactoring.',
    tags: ['Code Editor', 'GPT-4', 'Autocomplete', 'Refactoring'],
    price: 'Free tier + $20/mo Pro',
    guide: {
      overview: 'Cursor is a powerful AI-first IDE that transforms how you write code. It understands your entire codebase and helps you build features 10x faster.',
      steps: [
        'Download and install Cursor from cursor.sh — it works just like VS Code.',
        'Open your project folder and let Cursor index your codebase.',
        'Press Ctrl+K to open the AI command bar and type what you want to build.',
        'Use Tab to accept AI suggestions as you type code.',
        'Press Ctrl+L to open the AI chat — describe bugs or ask for explanations.',
        'Use "Edit with AI" (Ctrl+Shift+K) to refactor selected code blocks.',
      ],
      tips: '💡 Use @file, @folder, or @web in chat to give Cursor more context about what you\'re working on.',
      pros: ['Lightning-fast AI completions', 'Understands full codebase', 'Built-in chat with GPT-4', 'VS Code compatible extensions'],
      cons: ['Subscription needed for full power', 'Requires internet connection', 'Large memory footprint'],
      pricing: ['Free: 2000 completions/month', 'Pro: $20/month unlimited', 'Business: $40/user/month'],
    }
  },
  {
    id: 'github-copilot', name: 'GitHub Copilot', category: 'app-making', plan: 'paid',
    icon: '🐙', rating: 4.8, ratingCount: 98000, url: 'https://github.com/features/copilot',
    desc: 'GitHub\'s AI pair programmer that suggests whole lines and functions in real time inside your favorite editors.',
    tags: ['Code Completion', 'VS Code', 'JetBrains', 'OpenAI'],
    price: '$10/month',
    guide: {
      overview: 'GitHub Copilot is the world\'s most widely used AI coding assistant, trained on billions of lines of code to help you write better software faster.',
      steps: [
        'Sign up for GitHub Copilot at github.com/features/copilot.',
        'Install the Copilot extension in VS Code, JetBrains, or Neovim.',
        'Start typing a comment describing what you want to build.',
        'Accept suggestions with Tab key or cycle through alternatives with Alt+].',
        'Open Copilot Chat (sidebar) to ask questions about your code.',
        'Use /fix, /explain, /tests commands in the chat for instant help.',
      ],
      tips: '💡 Write detailed comments before functions — Copilot uses them as instructions to generate exactly what you need.',
      pros: ['Integrates with all major editors', 'Excellent for boilerplate', 'Massive training dataset', 'Chat included in newer plans'],
      cons: ['Monthly subscription', 'Can suggest outdated patterns', 'Privacy concerns with proprietary code'],
      pricing: ['Individual: $10/month', 'Business: $19/user/month', 'Enterprise: $39/user/month'],
    }
  },
  {
    id: 'bolt', name: 'Bolt.new', category: 'app-making', plan: 'free',
    icon: '⚡', rating: 4.8, ratingCount: 8900, url: 'https://bolt.new',
    desc: 'Build full-stack web apps in your browser using AI. Describe what you want and watch it build, deploy, and run — instantly.',
    tags: ['Full-Stack', 'Browser IDE', 'Deployment', 'React'],
    price: 'Free tier available',
    guide: {
      overview: 'Bolt.new is a revolutionary in-browser AI app builder powered by Claude. You describe an app, and it writes all the code and runs it — no setup needed.',
      steps: [
        'Go to bolt.new in your browser — no sign-up required to start.',
        'Type your app idea in the prompt box (e.g., "Build a todo app with React").',
        'Watch Bolt generate all files, install dependencies, and run the app live.',
        'Chat with Bolt to iterate — "Add dark mode" or "Make it mobile friendly".',
        'Click "Deploy" to share your app with a public URL instantly.',
        'Export the project to download the full source code.',
      ],
      tips: '💡 Be specific in your prompts — include tech stack preferences like "use TypeScript and Tailwind CSS".',
      pros: ['No setup required', 'Full-stack in browser', 'Instant deployment', 'Free to start'],
      cons: ['Monthly token limits on free tier', 'Complex apps may need manual tweaks', 'Limited to web apps'],
      pricing: ['Free: 150,000 tokens/day', 'Pro: $20/month', 'Teams: $30/user/month'],
    }
  },
  {
    id: 'v0', name: 'v0 by Vercel', category: 'app-making', plan: 'free',
    icon: '🔷', rating: 4.7, ratingCount: 6700, url: 'https://v0.dev',
    desc: 'Describe UI components and v0 generates production-ready React + Tailwind code you can copy or deploy to Vercel.',
    tags: ['UI Generation', 'React', 'Tailwind', 'Vercel'],
    price: 'Free with credits',
    guide: {
      overview: 'v0 by Vercel generates beautiful React UI components from text descriptions, producing clean Tailwind CSS and shadcn/ui code ready for production.',
      steps: [
        'Visit v0.dev and sign in with your GitHub account.',
        'Type a UI description like "A pricing page with 3 tiers and a toggle for annual billing".',
        'v0 generates multiple variations — click each to preview.',
        'Ask for tweaks: "Make the hero section darker" or "Add animations".',
        'Click "Copy Code" to get the full React component.',
        'Use "Open in StackBlitz" to see it in a live editor instantly.',
      ],
      tips: '💡 Reference well-known designs: "A Stripe-like pricing table" gives better results than generic descriptions.',
      pros: ['Production-ready code', 'Multiple variations per prompt', 'shadcn/ui integration', 'Free credits monthly'],
      cons: ['Credits run out quickly', 'React/Tailwind focused only', 'Complex layouts need refinement'],
      pricing: ['Free: 200 credits/month', 'Premium: $20/month', 'Teams available'],
    }
  },
  {
    id: 'lovable', name: 'Lovable', category: 'app-making', plan: 'free',
    icon: '💖', rating: 4.7, ratingCount: 5100, url: 'https://lovable.dev',
    desc: 'GPT Engineer\'s app builder — describe your app in plain English and get a fully working React app with Supabase backend.',
    tags: ['Full-Stack', 'React', 'Supabase', 'No-Code'],
    price: 'Free tier available',
    guide: {
      overview: 'Lovable (formerly GPT Engineer) builds complete full-stack applications from descriptions, including database schemas and authentication via Supabase.',
      steps: [
        'Sign up at lovable.dev and create a new project.',
        'Describe your app: "Build a task manager with user auth and team collaboration".',
        'Lovable builds the app and sets up a Supabase database automatically.',
        'Iterate in chat: "Add email notifications" or "Show a dashboard with stats".',
        'Connect your GitHub to sync code to your own repository.',
        'Deploy with one click to a live URL.',
      ],
      tips: '💡 Connect Supabase before starting for better database integration with automatic schema generation.',
      pros: ['Auth included automatically', 'Real Supabase backend', 'GitHub sync', 'Free starting tier'],
      cons: ['Messages limited on free plan', 'Best for CRUD apps', 'Complex business logic needs guidance'],
      pricing: ['Free: 5 messages/day', 'Starter: $20/month', 'Launch: $50/month'],
    }
  },
  {
    id: 'replit-ai', name: 'Replit AI', category: 'app-making', plan: 'free',
    icon: '🔁', rating: 4.5, ratingCount: 22000, url: 'https://replit.com',
    desc: 'Cloud IDE with AI built in — write, run, deploy code in 50+ languages directly in your browser with instant collaboration.',
    tags: ['Cloud IDE', 'Collaboration', '50+ Languages', 'Deployment'],
    price: 'Free + Hacker $7/mo',
    guide: {
      overview: 'Replit AI is a collaborative browser-based IDE where AI helps you write code, debug errors, and explain concepts — with zero-configuration deployments.',
      steps: [
        'Create a free account at replit.com.',
        'Click "+ Create Repl" and choose your language or use a template.',
        'Use the AI Chat panel on the right to ask "How do I read a CSV file?".',
        'Type code and Replit AI will auto-complete and suggest next lines.',
        'Click "Run" to instantly execute your code.',
        'Share your Repl URL with others for real-time collaboration.',
      ],
      tips: '💡 Use "Ghostwriter" feature for more powerful AI completions that understand your entire codebase.',
      pros: ['Zero setup needed', 'Runs in browser', 'Real-time collaboration', 'Free tier available'],
      cons: ['Performance limited on free tier', 'Repls sleep after inactivity', 'Not ideal for large projects'],
      pricing: ['Free: Basic features', 'Hacker: $7/month', 'Teams: $20/user/month'],
    }
  },
  {
    id: 'tabnine', name: 'Tabnine', category: 'app-making', plan: 'free',
    icon: '🔮', rating: 4.4, ratingCount: 31000, url: 'https://tabnine.com',
    desc: 'Privacy-first AI code completion that runs locally or in the cloud, supporting all major IDEs and 30+ languages.',
    tags: ['Code Completion', 'Privacy', 'Local AI', 'Multi-IDE'],
    price: 'Free + $12/mo Pro',
    guide: {
      overview: 'Tabnine offers AI-powered code completions with a strong focus on privacy — your code can stay on your machine with local models.',
      steps: [
        'Install the Tabnine extension in your IDE (VS Code, IntelliJ, etc.).',
        'Create a free Tabnine account and activate the plugin.',
        'Start coding — Tabnine will suggest completions automatically.',
        'Press Tab to accept, or Escape to dismiss.',
        'In Pro mode, select code blocks and ask Tabnine to refactor or explain them.',
        'Enable "Privacy Mode" to ensure no code leaves your machine.',
      ],
      tips: '💡 Tabnine learns from your coding style over time, becoming more accurate for your specific codebase patterns.',
      pros: ['Privacy-focused', 'Works offline (local model)', 'Supports 30+ languages', 'Lightweight'],
      cons: ['Less powerful than GPT-4 based tools', 'Team features require Pro', 'Smaller context window'],
      pricing: ['Free: Basic completions', 'Pro: $12/month', 'Enterprise: Custom pricing'],
    }
  },
  {
    id: 'windsurf', name: 'Windsurf (Codeium)', category: 'app-making', plan: 'free',
    icon: '🏄', rating: 4.6, ratingCount: 7200, url: 'https://codeium.com/windsurf',
    desc: 'Free AI IDE from Codeium with Cascade AI agent that can autonomously plan, write, and iterate on your entire codebase.',
    tags: ['AI IDE', 'Agentic', 'Free', 'Codeium'],
    price: 'Free + Pro $15/mo',
    guide: {
      overview: 'Windsurf is a next-generation AI IDE featuring "Cascade", an AI agent that doesn\'t just suggest code — it understands context and takes multi-step actions.',
      steps: [
        'Download Windsurf from codeium.com/windsurf — completely free to start.',
        'Open your project or start a new one from a template.',
        'Open Cascade (the AI panel) and describe what you want to build.',
        'Cascade will plan the task, write files, and show you diffs to approve.',
        'Use "inline edit" (Ctrl+I) to quickly change selected code.',
        'Cascade can search the web and your codebase simultaneously.',
      ],
      tips: '💡 Use Cascade\'s "Flow" mode for large refactors — it automatically handles file dependencies and import updates.',
      pros: ['Generous free tier', 'Agentic multi-file edits', 'Fast completions', 'Web search integration'],
      cons: ['Newer product, some rough edges', 'Smaller community than VS Code', 'Pro tier for heavier usage'],
      pricing: ['Free: 5 Flow uses/day', 'Pro: $15/month', 'Teams: $35/user/month'],
    }
  },

  /* ─── IMAGE & VIDEO EDITING ─── */
  {
    id: 'midjourney', name: 'Midjourney', category: 'image-video', plan: 'paid',
    icon: '🎨', rating: 4.9, ratingCount: 145000, url: 'https://midjourney.com',
    desc: 'The gold standard in AI image generation — stunning photorealistic and artistic images from text prompts via Discord.',
    tags: ['Image Generation', 'Photorealistic', 'Artistic', 'Discord'],
    price: 'From $10/month',
    guide: {
      overview: 'Midjourney creates breathtaking AI-generated images with unmatched artistic quality. It\'s used by designers, artists, and marketers worldwide.',
      steps: [
        'Subscribe at midjourney.com (Basic plan starts at $10/month).',
        'Join the Midjourney Discord server and go to a #newbies channel.',
        'Type /imagine followed by your prompt: "/imagine a neon city at night, cyberpunk style, ultra detailed".',
        'Four image variations are generated — click U1-U4 to upscale, V1-V4 for variations.',
        'Use "Make Variations" to explore different interpretations of your favorite.',
        'Add parameters like --ar 16:9 for widescreen or --style raw for realistic photos.',
      ],
      tips: '💡 Use the Midjourney web interface at midjourney.com for a more comfortable creation experience without Discord.',
      pros: ['Highest quality output', 'Incredible artistic range', 'Active community', 'Style consistency'],
      cons: ['Requires Discord (mostly)', 'Monthly subscription only', 'No free tier'],
      pricing: ['Basic: $10/month (200 images)', 'Standard: $30/month', 'Pro: $60/month'],
    }
  },
  {
    id: 'dalle3', name: 'DALL·E 3', category: 'image-video', plan: 'free',
    icon: '🖼️', rating: 4.7, ratingCount: 88000, url: 'https://openai.com/dall-e-3',
    desc: 'OpenAI\'s latest image model, integrated into ChatGPT. Understands nuanced prompts and generates precise, detailed images.',
    tags: ['Image Generation', 'ChatGPT', 'OpenAI', 'API'],
    price: 'Free in ChatGPT',
    guide: {
      overview: 'DALL·E 3 is OpenAI\'s most capable image model, accessible for free through ChatGPT. It excels at following detailed, nuanced instructions.',
      steps: [
        'Open ChatGPT at chat.openai.com (free account works).',
        'Start a new chat and describe your image in detail.',
        'ChatGPT will automatically refine your prompt and generate the image.',
        'Ask for revisions: "Make the background darker" or "Add a sunset sky".',
        'Use the "Edit" button in ChatGPT Plus to make in-painting edits.',
        'Access DALL·E 3 via API for integration into your own apps.',
      ],
      tips: '💡 DALL·E 3 is excellent with text in images — ask it to include readable text, logos, or signs.',
      pros: ['Free in ChatGPT', 'Excellent text understanding', 'API available', 'Follows complex prompts'],
      cons: ['Lower artistic quality vs Midjourney', 'Usage limits on free tier', 'Content restrictions'],
      pricing: ['Free: Limited in ChatGPT', 'ChatGPT Plus: $20/month', 'API: $0.04-$0.12 per image'],
    }
  },
  {
    id: 'adobe-firefly', name: 'Adobe Firefly', category: 'image-video', plan: 'free',
    icon: '🔥', rating: 4.6, ratingCount: 43000, url: 'https://firefly.adobe.com',
    desc: 'Adobe\'s family of creative AI models — safe for commercial use, trained on licensed content. Deep Photoshop and Creative Cloud integration.',
    tags: ['Image Generation', 'Adobe', 'Commercial Safe', 'Photoshop'],
    price: 'Free + Creative Cloud',
    guide: {
      overview: 'Adobe Firefly is built into Photoshop, Illustrator, and other Adobe apps. It\'s commercially safe because it\'s trained on Adobe Stock images.',
      steps: [
        'Visit firefly.adobe.com or open Photoshop (2024 version).',
        'In Photoshop, select an area and press the "Generative Fill" button.',
        'Type what you want to add or remove from the selection.',
        'Adobe generates 3 variations — pick your favorite.',
        'Use "Text to Image" at firefly.adobe.com to create standalone images.',
        'Use "Generative Expand" to extend your canvas with AI-generated content.',
      ],
      tips: '💡 Firefly\'s "Structure Reference" feature lets you use an existing image as a layout guide while changing the style completely.',
      pros: ['Commercial safe licensing', 'Integrated in Adobe apps', 'Generative Fill is revolutionary', 'Free plan available'],
      cons: ['Weaker standalone results vs Midjourney', 'Best with Adobe ecosystem', 'Free credits limited'],
      pricing: ['Free: 25 credits/month', 'Firefly Premium: $4.99/month', 'Creative Cloud: included'],
    }
  },
  {
    id: 'stable-diffusion', name: 'Stable Diffusion', category: 'image-video', plan: 'free',
    icon: '🌊', rating: 4.5, ratingCount: 67000, url: 'https://stability.ai',
    desc: 'Open-source AI image model you can run locally. Unlimited generations, custom models, and full control over the output.',
    tags: ['Open Source', 'Local', 'Unlimited', 'Custom Models'],
    price: '100% Free (local)',
    guide: {
      overview: 'Stable Diffusion is a free, open-source image generation model. Run it on your own computer for unlimited image generation with no restrictions.',
      steps: [
        'Download Automatic1111 (the most popular UI) from GitHub: github.com/AUTOMATIC1111.',
        'Install Python 3.10 and Git on your computer.',
        'Clone the repo and run "webui.bat" — it auto-downloads the model.',
        'Open localhost:7860 in your browser.',
        'Type a prompt and click Generate. Try negative prompts to exclude unwanted elements.',
        'Explore ControlNet for pose control, or download LoRA models for specific art styles.',
      ],
      tips: '💡 Use Civitai.com to find thousands of custom models, LoRAs, and textual inversions for any style.',
      pros: ['Completely free forever', 'Unlimited generations', 'Full control and customization', 'Huge model library'],
      cons: ['Requires a decent GPU (6GB+ VRAM)', 'Setup takes time', 'Technical knowledge needed'],
      pricing: ['Self-hosted: 100% free', 'Cloud (Stability AI): Credits-based', 'DreamStudio: $1 per 100 images'],
    }
  },
  {
    id: 'runway', name: 'Runway Gen-3', category: 'image-video', plan: 'paid',
    icon: '🎬', rating: 4.7, ratingCount: 29000, url: 'https://runwayml.com',
    desc: 'Professional AI video generation and editing — create stunning cinematic video clips from text prompts or images.',
    tags: ['Video Generation', 'Text-to-Video', 'Image-to-Video', 'Professional'],
    price: 'From $15/month',
    guide: {
      overview: 'Runway Gen-3 Alpha is the state-of-the-art in AI video generation, used by professional filmmakers and content creators for cinematic quality clips.',
      steps: [
        'Sign up at runwayml.com (free trial with 125 credits).',
        'Select "Gen-3 Alpha" from the dashboard.',
        'Choose Text-to-Video or upload an image for Image-to-Video.',
        'Write a detailed prompt: "A hawk soaring over mountains, golden hour, cinematic, 4K".',
        'Set duration (5 or 10 seconds) and click Generate.',
        'Use "Motion Brush" to control which parts of the image should move.',
      ],
      tips: '💡 For best results, describe camera movements: "slow dolly forward", "aerial crane shot", "handheld follow".',
      pros: ['Hollywood-quality video', 'Motion control tools', 'Active development', 'Wide creator community'],
      cons: ['Expensive for heavy use', 'Short clip duration', 'Credits disappear fast'],
      pricing: ['Free: 125 credits', 'Standard: $15/month', 'Pro: $35/month', 'Unlimited: $95/month'],
    }
  },
  {
    id: 'canva-ai', name: 'Canva AI', category: 'image-video', plan: 'free',
    icon: '🎪', rating: 4.6, ratingCount: 210000, url: 'https://canva.com',
    desc: 'Design platform with powerful AI features — Magic Studio generates images, removes backgrounds, and creates presentations from text.',
    tags: ['Design Platform', 'Presentations', 'Social Media', 'Templates'],
    price: 'Free + Pro $12.99/mo',
    guide: {
      overview: 'Canva\'s AI Magic Studio integrates AI deeply into a user-friendly design tool — perfect for non-designers creating professional graphics quickly.',
      steps: [
        'Sign up for free at canva.com.',
        'Click "Create a design" and choose a format (Post, Presentation, etc.).',
        'Click "Magic Media" in the left panel to generate AI images from text.',
        'Use "Background Remover" (one click) to isolate any subject from photos.',
        'Use "Magic Write" in the text panel to generate captions and copy.',
        'Try "Magic Design" — paste your content and AI creates a full design.',
      ],
      tips: '💡 Use "Magic Resize" (Pro) to instantly adapt any design to any social media format in one click.',
      pros: ['Beginner-friendly', 'Huge template library', 'Free forever tier', 'All-in-one design tool'],
      cons: ['Best features behind Pro paywall', 'Less control vs Photoshop', 'AI images have Canva watermark on free'],
      pricing: ['Free: Good features', 'Pro: $12.99/month', 'Teams: $14.99/user/month'],
    }
  },
  {
    id: 'kling-ai', name: 'Kling AI', category: 'image-video', plan: 'free',
    icon: '🎥', rating: 4.6, ratingCount: 14300, url: 'https://klingai.com',
    desc: 'Advanced AI video generator with realistic physics simulation — create up to 2-minute videos with stunning motion quality.',
    tags: ['Video Generation', 'Long Videos', 'Physics', 'Text-to-Video'],
    price: 'Free with daily credits',
    guide: {
      overview: 'Kling AI from Kuaishou creates longer, more realistic AI videos than most competitors, with impressive physics and human motion simulation.',
      steps: [
        'Sign up at klingai.com — free daily credits included.',
        'Select "AI Video" from the dashboard.',
        'Enter a detailed prompt describing the scene, camera angle, and movement.',
        'Choose duration (5s or 10s) and quality level.',
        'Click Generate — Kling renders in the cloud (takes 2-5 minutes).',
        'Download your video or share with a link.',
      ],
      tips: '💡 Kling excels at human and animal motion — try "a woman dancing ballet, slow motion, studio lighting".',
      pros: ['Up to 2-minute videos', 'Realistic physics', 'Daily free credits', 'Excellent human motion'],
      cons: ['Free credits limited', 'Slower generation than some rivals', 'Chinese platform (some latency)'],
      pricing: ['Free: Daily credits', 'Standard: $9.99/month', 'Pro: $29.99/month'],
    }
  },

  /* ─── WRITING & CONTENT ─── */
  {
    id: 'chatgpt', name: 'ChatGPT', category: 'writing', plan: 'free',
    icon: '💬', rating: 4.9, ratingCount: 2100000, url: 'https://chat.openai.com',
    desc: 'The world\'s most popular AI assistant — write essays, emails, code, stories, and anything else in seconds with GPT-4o.',
    tags: ['Writing', 'Chatbot', 'GPT-4o', 'Versatile'],
    price: 'Free + Plus $20/mo',
    guide: {
      overview: 'ChatGPT is OpenAI\'s conversational AI that can write, edit, analyze, code, and research. It\'s the most versatile AI tool available.',
      steps: [
        'Visit chat.openai.com and create a free account.',
        'Start a new chat and describe what you need.',
        'For writing, say: "Write a professional email to decline a meeting politely".',
        'Ask for revisions: "Make it shorter" or "More formal tone".',
        'Use Custom Instructions (Settings) to set your preferences permanently.',
        'Try GPT-4o (free) for image understanding and voice conversations.',
      ],
      tips: '💡 Use the "Continue generating" prompt if ChatGPT cuts off — or ask it to expand specific sections.',
      pros: ['Incredibly versatile', 'Free tier available', 'GPT-4o access on free', 'Image understanding'],
      cons: ['Knowledge cutoff', 'Hallucinations possible', 'Heavy traffic can slow it down'],
      pricing: ['Free: GPT-4o limited', 'Plus: $20/month', 'Team: $30/user/month'],
    }
  },
  {
    id: 'claude', name: 'Claude', category: 'writing', plan: 'free',
    icon: '🧠', rating: 4.9, ratingCount: 890000, url: 'https://claude.ai',
    desc: 'Anthropic\'s AI assistant known for nuanced writing, long-context understanding, and thoughtful, detailed responses.',
    tags: ['Writing', 'Long Context', 'Analysis', 'Coding'],
    price: 'Free + Pro $20/mo',
    guide: {
      overview: 'Claude by Anthropic is widely regarded as the best AI for long-form writing, nuanced analysis, and working with large documents. Claude 3.5 Sonnet is exceptional.',
      steps: [
        'Visit claude.ai and create a free account.',
        'Start a conversation — Claude handles very long texts (up to 200k tokens).',
        'Upload PDFs, documents, or images for Claude to analyze.',
        'Ask Claude to write, edit, summarize, or transform content.',
        'Use Projects (Pro) to maintain context across multiple conversations.',
        'Try "Artifacts" — Claude creates interactive previews for code and content.',
      ],
      tips: '💡 Claude is exceptional for nuanced tasks like "Write in the style of [author]" or "Critique this essay like a professor".',
      pros: ['Best-in-class writing quality', '200k context window', 'Thoughtful, nuanced outputs', 'Document analysis'],
      cons: ['No free image generation', 'Message limits on free', 'Web search limited'],
      pricing: ['Free: Claude 3.5 Haiku', 'Pro: $20/month', 'Teams: $25/user/month'],
    }
  },
  {
    id: 'jasper', name: 'Jasper AI', category: 'writing', plan: 'paid',
    icon: '🦄', rating: 4.5, ratingCount: 34000, url: 'https://jasper.ai',
    desc: 'Marketing-focused AI writing platform for brands — create consistent, on-brand content at scale with team collaboration.',
    tags: ['Marketing Copy', 'Brand Voice', 'Team Collaboration', 'Templates'],
    price: 'From $39/month',
    guide: {
      overview: 'Jasper is an enterprise-grade AI writing tool built specifically for marketing teams, with brand voice training, campaign management, and collaboration tools.',
      steps: [
        'Sign up at jasper.ai (7-day free trial).',
        'Set up your Brand Voice by uploading examples of your writing style.',
        'Browse 80+ templates — "Product Description", "Blog Post Intro", "Ad Copy".',
        'Fill in the template details and click Generate.',
        'Use "Long-form Assistant" for full blog posts — give it an outline first.',
        'Collaborate with your team by sharing docs inside Jasper.',
      ],
      tips: '💡 Upload your brand style guide to Jasper\'s "Knowledge Base" so it always writes in your brand\'s voice.',
      pros: ['Brand voice consistency', 'Marketing-specific templates', 'Team features', 'Plagiarism checker'],
      cons: ['Expensive starting price', 'Not great for creative writing', 'Overkill for solo users'],
      pricing: ['Creator: $39/month', 'Pro: $59/month', 'Business: Custom pricing'],
    }
  },
  {
    id: 'copy-ai', name: 'Copy.ai', category: 'writing', plan: 'free',
    icon: '📝', rating: 4.4, ratingCount: 27000, url: 'https://copy.ai',
    desc: 'AI copywriting and workflow automation — generate social posts, emails, ad copy, and sales content with pre-built workflows.',
    tags: ['Copywriting', 'Social Media', 'Automation', 'Templates'],
    price: 'Free + Pro $49/mo',
    guide: {
      overview: 'Copy.ai automates your entire content workflow — from research to writing to publishing — with AI agents that handle repetitive marketing tasks.',
      steps: [
        'Create a free account at copy.ai.',
        'Go to "Workflows" and choose from pre-built automation templates.',
        'Try the "Blog Post Workflow" — enter a topic and get a full article.',
        'Use "Chat" for quick one-off copy needs.',
        'Create custom workflows by connecting AI steps together.',
        'Integrate with HubSpot, Salesforce, or Webflow for automated publishing.',
      ],
      tips: '💡 The "Infobase" feature lets you store your brand info, competitor research, and product details for consistent outputs.',
      pros: ['Generous free plan', 'Powerful workflow automation', 'CRM integrations', 'Quick copy generation'],
      cons: ['Quality inconsistent without good prompts', 'Premium workflows need paid plan', 'UI can be overwhelming'],
      pricing: ['Free: 2000 words/month', 'Starter: $49/month', 'Advanced: $249/month'],
    }
  },
  {
    id: 'grammarly', name: 'Grammarly', category: 'writing', plan: 'free',
    icon: '✅', rating: 4.6, ratingCount: 312000, url: 'https://grammarly.com',
    desc: 'AI writing assistant that checks grammar, style, tone, and clarity. Works everywhere — browser, email, Word, Google Docs.',
    tags: ['Grammar', 'Spell Check', 'Tone', 'Browser Extension'],
    price: 'Free + Premium $12/mo',
    guide: {
      overview: 'Grammarly is the most widely used writing assistant, now powered by generative AI for suggestions, rewrites, and full content generation.',
      steps: [
        'Install Grammarly browser extension from grammarly.com.',
        'Create a free account — Grammarly activates on all text fields automatically.',
        'See real-time suggestions as you type — click to apply corrections.',
        'Use the sidebar for full document analysis (goals, readability, tone).',
        'In the Grammarly Editor, use "Improve it" to rewrite entire sentences.',
        'GrammarlyGO (AI) can generate drafts, replies, and summaries.',
      ],
      tips: '💡 Set your "Goals" (audience, tone, domain) in Grammarly to get suggestions tailored to your specific context.',
      pros: ['Works everywhere', 'Excellent basic features free', 'Browser extension is seamless', 'Tone detection'],
      cons: ['Best features are Premium only', 'Can over-correct casual writing', 'AI features need subscription'],
      pricing: ['Free: Basic grammar', 'Premium: $12/month', 'Business: $15/user/month'],
    }
  },

  /* ─── CHATBOTS & ASSISTANTS ─── */
  {
    id: 'gemini', name: 'Google Gemini', category: 'chatbots', plan: 'free',
    icon: '✨', rating: 4.7, ratingCount: 780000, url: 'https://gemini.google.com',
    desc: 'Google\'s most capable AI assistant with real-time web search, 1M context window, image understanding, and deep Google Workspace integration.',
    tags: ['Google', 'Web Search', 'Multimodal', 'Workspace'],
    price: 'Free + Advanced $19.99/mo',
    guide: {
      overview: 'Google Gemini 2.0 is a powerhouse AI assistant with live web access, the longest context window available, and seamless integration with Google\'s entire ecosystem.',
      steps: [
        'Visit gemini.google.com with your Google account.',
        'Type any question — Gemini searches the web in real time for current info.',
        'Upload images, PDFs, or even videos and ask questions about them.',
        'Use "Gems" (custom AI personas) for specific tasks like "Study Coach".',
        'Integrate with Gmail, Docs, Drive for AI assistance in Google Workspace.',
        'Try "Deep Research" for multi-hour comprehensive research reports.',
      ],
      tips: '💡 Gemini\'s 1 million token context means you can paste an entire book and ask questions about it.',
      pros: ['Real-time web access', 'Free tier is very capable', 'Google integration', 'Massive context window'],
      cons: ['Inconsistent creative writing', 'Privacy concerns for some users', 'Image generation limited'],
      pricing: ['Free: Gemini 2.0 Flash', 'Advanced: $19.99/month', 'Enterprise: Custom'],
    }
  },
  {
    id: 'perplexity', name: 'Perplexity AI', category: 'chatbots', plan: 'free',
    icon: '🔮', rating: 4.7, ratingCount: 58000, url: 'https://perplexity.ai',
    desc: 'AI-powered search engine that gives sourced answers with citations — perfect for research and fact-finding.',
    tags: ['AI Search', 'Citations', 'Research', 'Real-time'],
    price: 'Free + Pro $20/mo',
    guide: {
      overview: 'Perplexity combines the power of LLMs with real-time web search to give you accurate, cited answers — the future of search engines.',
      steps: [
        'Go to perplexity.ai — no account needed to start.',
        'Type your research question naturally.',
        'Perplexity searches the web and synthesizes a cited answer.',
        'Click on citations (numbered links) to verify sources.',
        'Use "Focus" buttons: Academic for papers, YouTube for videos, Reddit for opinions.',
        'Enable "Pro Search" (free 5/day) for deeper multi-step research.',
      ],
      tips: '💡 Use Perplexity Spaces (Pro) to create research hubs with persistent context — great for ongoing projects.',
      pros: ['Always up-to-date info', 'Citations included', 'Multiple source types', 'Great free tier'],
      cons: ['Not great for creative tasks', 'Pro needed for advanced features', 'Can miss nuanced questions'],
      pricing: ['Free: 5 Pro searches/day', 'Pro: $20/month', 'Enterprise: $40/user/month'],
    }
  },
  {
    id: 'character-ai', name: 'Character.AI', category: 'chatbots', plan: 'free',
    icon: '🎭', rating: 4.5, ratingCount: 195000, url: 'https://character.ai',
    desc: 'Roleplay and chat with AI characters — fictional, historical, or create your own custom AI persona for any purpose.',
    tags: ['Roleplay', 'Custom Characters', 'Creative', 'Entertainment'],
    price: 'Free + c.ai+ $9.99/mo',
    guide: {
      overview: 'Character.AI lets you have conversations with AI personas — from Elon Musk to fictional heroes — or create your own custom AI character.',
      steps: [
        'Sign up at character.ai — no payment needed.',
        'Browse the character directory or use the search bar.',
        'Click on a character to start chatting.',
        'Rate responses with thumbs up/down to improve the character.',
        'Create your own character: Click "Create" and define personality, background, and example conversations.',
        'Share your character publicly for others to discover.',
      ],
      tips: '💡 Use the "Advanced settings" when creating a character to define their speaking style and behavioral boundaries precisely.',
      pros: ['Huge character library', 'Fun and engaging', 'Free to use', 'Create custom personas'],
      cons: ['Not for serious research', 'Characters can go off-script', 'Content filters limit some roleplay'],
      pricing: ['Free: Standard access', 'c.ai+: $9.99/month (priority)'],
    }
  },
  {
    id: 'poe', name: 'Poe by Quora', category: 'chatbots', plan: 'free',
    icon: '🎯', rating: 4.4, ratingCount: 42000, url: 'https://poe.com',
    desc: 'One app to access GPT-4o, Claude, Gemini, Llama, and 50+ AI models — compare responses side by side with one subscription.',
    tags: ['Multi-Model', 'GPT-4o', 'Claude', 'Compare'],
    price: 'Free + $19.99/mo',
    guide: {
      overview: 'Poe is the ultimate AI model aggregator — access every major AI in one place, create custom bots, and compare answers across models.',
      steps: [
        'Download the Poe app or visit poe.com.',
        'Select any AI model from the list (Claude, GPT-4o, Gemini, etc.).',
        'Start chatting — all your chats are saved in one place.',
        'Create a "Bot" by combining a system prompt with any model.',
        'Share your bot with others using a public link.',
        'Use "Compare" to send the same question to multiple models simultaneously.',
      ],
      tips: '💡 Poe\'s daily point system means you get some access to premium models for free every day — test models before subscribing to their individual services.',
      pros: ['50+ AI models in one place', 'Compare models easily', 'Custom bot creation', 'Daily free credits'],
      cons: ['Premium models use points quickly', 'Not as deep as native apps', 'UI can feel crowded'],
      pricing: ['Free: Daily point allowance', 'Premium: $19.99/month unlimited'],
    }
  },

  /* ─── MUSIC & AUDIO ─── */
  {
    id: 'suno', name: 'Suno AI', category: 'music-audio', plan: 'free',
    icon: '🎶', rating: 4.8, ratingCount: 49000, url: 'https://suno.com',
    desc: 'Create original, full-length songs from text prompts — complete with lyrics, melody, and vocals in any music genre.',
    tags: ['Music Generation', 'Lyrics', 'Vocals', 'Any Genre'],
    price: 'Free + Pro $8/mo',
    guide: {
      overview: 'Suno creates complete, professional-sounding songs from text prompts. It\'s remarkably good — generating realistic vocals, instruments, and production in seconds.',
      steps: [
        'Go to suno.com and sign in with Google/Discord.',
        'Click "Create" and type a song description: "Upbeat pop song about summer adventures".',
        'Or enable "Custom Mode" to write your own lyrics and control the style.',
        'Suno generates two variations — listen and choose your favorite.',
        'Use "Extend" to add more sections (chorus, bridge, outro).',
        'Download as MP3 or share with a link.',
      ],
      tips: '💡 Add genre, mood, instruments, and era in your prompt: "1980s new wave synth-pop, melancholic, driving beat, female vocals".',
      pros: ['Full songs with vocals', 'Any genre imaginable', 'Free daily credits', 'Extend tracks easily'],
      cons: ['Commercial use requires paid plan', 'Lyrics can be nonsensical', 'Style control limited on free'],
      pricing: ['Free: 50 credits/day (10 songs)', 'Pro: $8/month (500 credits)', 'Premier: $24/month'],
    }
  },
  {
    id: 'udio', name: 'Udio', category: 'music-audio', plan: 'free',
    icon: '🎵', rating: 4.7, ratingCount: 28000, url: 'https://udio.com',
    desc: 'Create studio-quality AI music with stunning realism — strong genre versatility and unique audio quality perfect for content creators.',
    tags: ['Music Generation', 'High Quality', 'Genre Versatile', 'Creator'],
    price: 'Free + Standard $10/mo',
    guide: {
      overview: 'Udio is a top competitor to Suno with arguably better audio quality and more nuanced genre control. Excellent for content creators needing background music.',
      steps: [
        'Visit udio.com and create a free account.',
        'Type a prompt or use the tag system to specify genres, moods, and instruments.',
        'Generate two tracks and pick your favorite.',
        'Click "Remix" to generate variations that stay close to a track you like.',
        'Use "Extend" (add intro, outro, bridge) to build full-length songs.',
        'Enable "Manual Mode" for fine control over sections.',
      ],
      tips: '💡 Udio excels at jazz, classical, and world music genres — areas where other AI music tools struggle.',
      pros: ['Excellent audio quality', 'Great genre range', 'Free daily generations', 'Remix feature'],
      cons: ['Less consistent than Suno', 'Commercial license needs paid plan', 'Limited lyric control'],
      pricing: ['Free: 10 tracks/day', 'Standard: $10/month', 'Pro: $30/month'],
    }
  },
  {
    id: 'elevenlabs', name: 'ElevenLabs', category: 'music-audio', plan: 'free',
    icon: '🎙️', rating: 4.9, ratingCount: 78000, url: 'https://elevenlabs.io',
    desc: 'Industry-leading AI voice synthesis — clone any voice with 30 seconds of audio, create audiobooks, dub videos in 29 languages.',
    tags: ['Voice Cloning', 'Text-to-Speech', 'Multilingual', 'Audiobooks'],
    price: 'Free + Starter $5/mo',
    guide: {
      overview: 'ElevenLabs produces the most realistic AI voices available. It\'s used for podcasts, audiobooks, video dubbing, and building voice AI applications.',
      steps: [
        'Sign up at elevenlabs.io (free account includes 10,000 characters/month).',
        'Select "Text to Speech" and choose from 1000+ voices.',
        'Paste your text and click Generate — download as MP3.',
        'To clone a voice: go to "Voice Cloning" and upload 1-5 min of clear audio.',
        'Adjust "Stability" and "Clarity" sliders to tune the output.',
        'Use the "Projects" feature to generate full audiobooks from documents.',
      ],
      tips: '💡 Use "Turbo v2.5" model for the best balance of speed and quality. Use "Multilingual v2" for non-English voices.',
      pros: ['Best-in-class voice quality', 'Voice cloning from short samples', '29 languages', 'Free tier'],
      cons: ['Free tier character limit', 'Voice cloning raises ethical concerns', 'Premium voices behind paywall'],
      pricing: ['Free: 10k chars/month', 'Starter: $5/month', 'Creator: $22/month'],
    }
  },
  {
    id: 'murf-ai', name: 'Murf AI', category: 'music-audio', plan: 'paid',
    icon: '🎤', rating: 4.5, ratingCount: 21000, url: 'https://murf.ai',
    desc: 'Professional AI voiceover studio for presentations, ads, and explainer videos — 120+ realistic voices in 20 languages.',
    tags: ['Voiceover', 'Presentations', 'Video Dubbing', 'Professional'],
    price: 'From $19/month',
    guide: {
      overview: 'Murf is a studio-grade AI voice platform designed for business use — create professional voiceovers for explainer videos, ads, and eLearning content.',
      steps: [
        'Sign up at murf.ai (free trial available).',
        'Click "Create new Studio" and paste your script.',
        'Browse and select from 120+ AI voices.',
        'Adjust speaking rate, pitch, and emphasis for each sentence.',
        'Add background music from Murf\'s licensed library.',
        'Export the final audio as MP3 or sync to a video file.',
      ],
      tips: '💡 Use "Pause" tags in your script to add natural-sounding breaks between sentences and paragraphs.',
      pros: ['Professional grade voices', 'Script + voiceover studio in one', 'Background music library', 'Team collaboration'],
      cons: ['No free tier (trial only)', 'More expensive than ElevenLabs', 'Voice cloning not available'],
      pricing: ['Basic: $19/month', 'Pro: $26/month', 'Enterprise: Custom'],
    }
  },

  /* ─── DESIGN & ART ─── */
  {
    id: 'figma-ai', name: 'Figma AI', category: 'design', plan: 'paid',
    icon: '🎯', rating: 4.7, ratingCount: 67000, url: 'https://figma.com',
    desc: 'Figma\'s built-in AI features — generate UI layers from text, auto-rename layers, remove backgrounds, and generate copy.',
    tags: ['UI Design', 'Prototyping', 'Auto-Layout', 'Team Collaboration'],
    price: '$15/month',
    guide: {
      overview: 'Figma is the industry standard UI design tool. Its AI features ("Make Designs", "Rename Layers", "Generate Copy") supercharge your design workflow.',
      steps: [
        'Open Figma at figma.com — you need a paid plan for AI features.',
        'Right-click any frame and select "Plugins > AI features".',
        'Use "Make Designs" to generate UI from a text description.',
        'Select multiple layers and right-click "Rename layers" — AI names them intelligently.',
        'Use "Generate Copy" to fill placeholder text with realistic content.',
        'Try "Auto Layout" + AI to create responsive designs automatically.',
      ],
      tips: '💡 Use Figma\'s "Dev Mode" (AI-assisted) to automatically extract CSS, iOS, and Android code from your designs.',
      pros: ['Industry standard tool', 'Real-time collaboration', 'Extensive plugin ecosystem', 'Code export'],
      cons: ['AI features need paid plan', 'Learning curve for beginners', 'Heavy for older computers'],
      pricing: ['Starter: Free (limited)', 'Professional: $15/month', 'Organization: $45/user/month'],
    }
  },
  {
    id: 'framer', name: 'Framer', category: 'design', plan: 'free',
    icon: '📐', rating: 4.6, ratingCount: 38000, url: 'https://framer.com',
    desc: 'Design and publish stunning websites with AI — describe a site and Framer generates the design, copy, and layout instantly.',
    tags: ['Website Builder', 'No-Code', 'AI Design', 'Animation'],
    price: 'Free + Mini $5/mo',
    guide: {
      overview: 'Framer is the most powerful no-code website builder, with AI that generates complete website designs from a single sentence description.',
      steps: [
        'Go to framer.com and click "Start for free".',
        'Click "AI" in the top bar and describe your website.',
        'Framer generates a full multi-page site — click through to preview.',
        'Edit any element by clicking it — works like a design tool.',
        'Drag in UI components from the library for more complex sections.',
        'Click "Publish" to get a live website at yoursite.framer.website.',
      ],
      tips: '💡 Connect your own domain (framer.com/settings) and enable CMS for a blog — Framer is a complete website solution.',
      pros: ['AI generates full sites', 'Beautiful animations built-in', 'Free hosting included', 'Designer-friendly'],
      cons: ['Ecommerce not native', 'Complex logic needs code', 'Monthly site visitor limits on free'],
      pricing: ['Free: 1 project, framer.website', 'Mini: $5/month (custom domain)', 'Basic: $15/month'],
    }
  },
  {
    id: 'looka', name: 'Looka', category: 'design', plan: 'paid',
    icon: '💫', rating: 4.4, ratingCount: 17000, url: 'https://looka.com',
    desc: 'AI logo designer — answer a few questions about your brand and get hundreds of professional logo options in minutes.',
    tags: ['Logo Design', 'Brand Kit', 'No Design Skills', 'Business'],
    price: 'From $20 one-time',
    guide: {
      overview: 'Looka uses AI to generate professional logos based on your business name, industry, and style preferences — no design skills needed.',
      steps: [
        'Go to looka.com and enter your company name and industry.',
        'Select your preferred colors and styles from the options shown.',
        'Looka shows 50+ logo variations — click to customize any of them.',
        'Edit colors, fonts, icons, and layouts in the logo editor.',
        'Purchase to download the full logo package (SVG, PNG, various sizes).',
        'Optionally get the Brand Kit with business card, letterhead templates.',
      ],
      tips: '💡 Browse competitors\' logos first to understand what stands out in your industry before generating.',
      pros: ['Hundreds of options generated', 'Easy customization', 'Full vector files included', 'Brand kit available'],
      cons: ['Must pay to download', 'AI generated (not unique custom work)', 'Limited without purchase'],
      pricing: ['Logo only: $20 one-time', 'Brand Kit: $65 one-time', 'Brand Subscription: $96/year'],
    }
  },

  /* ─── PRODUCTIVITY & WORKFLOW ─── */
  {
    id: 'notion-ai', name: 'Notion AI', category: 'productivity', plan: 'paid',
    icon: '📓', rating: 4.7, ratingCount: 123000, url: 'https://notion.so',
    desc: 'AI built into your workspace — summarize notes, generate content, extract insights from databases, and automate your workflow.',
    tags: ['Notes', 'Workspace', 'Summarize', 'Database'],
    price: '+$8/month add-on',
    guide: {
      overview: 'Notion AI supercharges the world\'s most popular productivity app — it can write, edit, summarize, and analyze your entire knowledge base.',
      steps: [
        'Open any Notion page and press Space bar to activate AI.',
        'Choose from AI actions: Write, Summarize, Find action items, Fix spelling.',
        'Highlight existing text and press Ctrl+J to apply AI edits.',
        'Use "AI Autofill" in databases to fill properties with AI-generated data.',
        'Ask Notion AI questions about your entire workspace with "Ask AI".',
        'Generate entire documents from scratch with "Generate with AI".',
      ],
      tips: '💡 Use "Extract action items" after every meeting note to automatically get your to-do list without reading through everything.',
      pros: ['Integrated into your existing workspace', 'Database AI autofill is powerful', 'Asks across all your notes', 'Works with Notion\'s flexibility'],
      cons: ['Requires existing Notion subscription', 'Add-on cost on top of base plan', 'Not the most powerful AI'],
      pricing: ['Notion Free + $8 AI add-on', 'Notion Plus + AI: $16/month', 'Team plans available'],
    }
  },
  {
    id: 'zapier-ai', name: 'Zapier AI', category: 'productivity', plan: 'free',
    icon: '⚡', rating: 4.6, ratingCount: 89000, url: 'https://zapier.com',
    desc: 'Automate workflows between 6000+ apps with AI — describe your automation in plain English and Zapier builds it for you.',
    tags: ['Automation', '6000+ Apps', 'No-Code', 'Workflows'],
    price: 'Free + Starter $19.99/mo',
    guide: {
      overview: 'Zapier connects 6000+ apps and now uses AI to build automation workflows from natural language descriptions — no technical knowledge required.',
      steps: [
        'Sign up at zapier.com — free plan connects up to 5 Zaps.',
        'Click "Create Zap" and describe what you want to automate.',
        'Zapier AI suggests a workflow — review and confirm the steps.',
        'Connect your apps (Gmail, Slack, Sheets, etc.) with your accounts.',
        'Test the Zap to make sure it works correctly.',
        'Turn it on — it runs automatically from now on.',
      ],
      tips: '💡 Use "AI by Zapier" step to add GPT-4 processing into the middle of any workflow — e.g., summarize emails before forwarding them.',
      pros: ['6000+ app integrations', 'AI builds Zaps from descriptions', 'Free tier available', 'Very reliable'],
      cons: ['Complex workflows get expensive', 'Task limits on lower plans', 'Debugging multi-step Zaps can be tricky'],
      pricing: ['Free: 5 Zaps, 100 tasks/month', 'Starter: $19.99/month', 'Professional: $49/month'],
    }
  },
  {
    id: 'otter-ai', name: 'Otter.ai', category: 'productivity', plan: 'free',
    icon: '🦦', rating: 4.5, ratingCount: 45000, url: 'https://otter.ai',
    desc: 'AI meeting assistant that transcribes, summarizes, and captures action items from any meeting in real time.',
    tags: ['Meeting Notes', 'Transcription', 'Zoom', 'Teams'],
    price: 'Free + Pro $16.99/mo',
    guide: {
      overview: 'Otter.ai joins your Zoom, Teams, or Meet calls and automatically transcribes everything, generates summaries, and identifies action items.',
      steps: [
        'Sign up at otter.ai and connect your calendar.',
        'Install the Otter Calendar extension to auto-join meetings.',
        'Start a meeting — Otter joins automatically and transcribes in real time.',
        'During the meeting, anyone can add highlights or comments.',
        'After the meeting, get an AI-generated summary + action items via email.',
        'Search across all past transcripts to find any conversation.',
      ],
      tips: '💡 Use "Otter AI Chat" to ask questions about your transcripts — "What did John say about the budget?".',
      pros: ['Joins meetings automatically', 'Real-time transcription', 'Excellent search', 'Free tier available'],
      cons: ['Limited minutes on free plan', 'Accuracy drops with accents', 'Meeting bot joining can surprise guests'],
      pricing: ['Free: 300 min/month', 'Pro: $16.99/month', 'Business: $30/user/month'],
    }
  },
  {
    id: 'reclaim-ai', name: 'Reclaim.ai', category: 'productivity', plan: 'free',
    icon: '📅', rating: 4.6, ratingCount: 18000, url: 'https://reclaim.ai',
    desc: 'AI calendar assistant that automatically schedules your tasks, meetings, habits, and breaks for maximum productivity.',
    tags: ['Calendar', 'Time Management', 'Scheduling', 'Google Calendar'],
    price: 'Free + Pro $8/mo',
    guide: {
      overview: 'Reclaim.ai uses AI to analyze your calendar and automatically find and defend time for your most important tasks, habits, and focus time.',
      steps: [
        'Sign up at reclaim.ai and connect your Google Calendar.',
        'Add "Tasks" with deadlines and time estimates.',
        'Reclaim automatically finds free slots and schedules them.',
        'Set "Habits" (daily workouts, focus blocks) — Reclaim protects this time.',
        'Enable Smart Scheduling for 1-on-1 meeting scheduling automation.',
        'View your "Productivity Analytics" to see where your time actually goes.',
      ],
      tips: '💡 Set your "working hours" and "meeting hours" to prevent Reclaim from scheduling tasks during times you want free.',
      pros: ['Automatically schedules tasks', 'Habit scheduling', 'Meeting scheduler included', 'Analytics dashboard'],
      cons: ['Google Calendar only', 'AI recommendations take getting used to', 'Heavy calendar usage needed to see value'],
      pricing: ['Free: Core features', 'Starter: $8/month', 'Business: $12/user/month'],
    }
  },

  /* ─── MARKETING & SEO ─── */
  {
    id: 'surfer-seo', name: 'Surfer SEO', category: 'marketing', plan: 'paid',
    icon: '🏄', rating: 4.7, ratingCount: 23000, url: 'https://surferseo.com',
    desc: 'AI content optimization for SEO — write articles that rank on Google with real-time scoring, NLP keywords, and competitor analysis.',
    tags: ['SEO', 'Content Optimization', 'Keyword Research', 'Ranking'],
    price: 'From $89/month',
    guide: {
      overview: 'Surfer SEO analyzes top-ranking pages and tells you exactly what to write to outrank competitors — from keyword density to content structure.',
      steps: [
        'Sign up at surferseo.com and go to "Content Editor".',
        'Enter your target keyword and select your target country.',
        'Surfer analyzes the top 20 ranking pages and creates guidelines.',
        'Write your article inside the Content Editor — score updates in real time.',
        'Add keywords shown in the right panel to increase your Content Score.',
        'Target a score of 70+ before publishing.',
      ],
      tips: '💡 Use Surfer\'s "AI Outline" feature first to generate a content structure, then write your content following that structure.',
      pros: ['Data-driven content strategy', 'Real-time content scoring', 'SERP analyzer', 'Excellent keyword density insights'],
      cons: ['Expensive for small businesses', 'Best with existing SEO knowledge', 'Audit features need higher plan'],
      pricing: ['Essential: $89/month', 'Scale: $129/month', 'Enterprise: Custom'],
    }
  },
  {
    id: 'adcreative-ai', name: 'AdCreative.ai', category: 'marketing', plan: 'paid',
    icon: '📢', rating: 4.5, ratingCount: 14000, url: 'https://adcreative.ai',
    desc: 'AI-powered ad creative generator — create high-converting banner ads, social ads, and texts for Google, Meta, and more.',
    tags: ['Ad Design', 'Social Media Ads', 'Conversion Optimization', 'Templates'],
    price: 'From $21/month',
    guide: {
      overview: 'AdCreative.ai generates entire advertising campaigns — visual creatives, headlines, and copy — trained specifically on high-converting ads.',
      steps: [
        'Sign up at adcreative.ai and create a brand profile.',
        'Upload your logo and brand colors.',
        'Select your platform (Facebook, Instagram, Google Display, etc.).',
        'Enter your product info and campaign goal.',
        'Generate 100+ creative variations in one click.',
        'Sort by "Creative Score" to find the highest-predicted performers first.',
      ],
      tips: '💡 Connect your Facebook Ads account so AdCreative can learn from your actual performance data for better predictions.',
      pros: ['Generates 100+ variations instantly', 'Performance score prediction', 'Multiple ad formats', 'Team collaboration'],
      cons: ['Quality varies', 'Requires brand setup investment', 'Not a replacement for strategic thinking'],
      pricing: ['Starter: $21/month', 'Professional: $141/month', 'Ultimate: $399/month'],
    }
  },

  /* ─── EDUCATION & RESEARCH ─── */
  {
    id: 'consensus', name: 'Consensus', category: 'education', plan: 'free',
    icon: '📚', rating: 4.6, ratingCount: 12000, url: 'https://consensus.app',
    desc: 'AI search engine that finds evidence in scientific research papers — get answers backed by peer-reviewed studies instantly.',
    tags: ['Academic Research', 'Science', 'Citations', 'Evidence-Based'],
    price: 'Free + Premium $9.99/mo',
    guide: {
      overview: 'Consensus searches 200+ million scientific papers and synthesizes consensus findings from multiple studies — your AI research assistant with citations.',
      steps: [
        'Go to consensus.app — no account needed to start.',
        'Ask a research question: "Does intermittent fasting improve cognitive function?".',
        'Consensus shows papers that agree, disagree, or are inconclusive.',
        'See the "Consensus Meter" for a quick visual of scientific agreement.',
        'Click any paper for the full abstract and citation.',
        'Enable "GPT-4 Synthesis" to get a narrative summary of the findings.',
      ],
      tips: '💡 Ask specific, well-defined questions for best results — "exercise reduce anxiety" works better than "is exercise good?".',
      pros: ['Evidence-based answers', 'Citations always included', 'Free to use', 'Covers all scientific domains'],
      cons: ['Premium for all features', 'Only covers published research', 'Can miss nuanced debates'],
      pricing: ['Free: 20 searches/month', 'Premium: $9.99/month', 'Teams available'],
    }
  },
  {
    id: 'khanmigo', name: 'Khanmigo (Khan Academy)', category: 'education', plan: 'paid',
    icon: '🎓', rating: 4.7, ratingCount: 28000, url: 'https://khanacademy.org/khanmigo',
    desc: 'AI tutor from Khan Academy that teaches through Socratic dialogue — guides students to answers instead of just giving them.',
    tags: ['AI Tutor', 'K-12', 'Math', 'Socratic Method'],
    price: '$4/month or $44/year',
    guide: {
      overview: 'Khanmigo is Khan Academy\'s AI tutor that asks guiding questions to help students discover answers themselves — never just giving the solution.',
      steps: [
        'Go to khanacademy.org and subscribe to Khanmigo ($4/month).',
        'Open any lesson, video, or exercise on Khan Academy.',
        'Click the Khanmigo button to chat about that specific topic.',
        'Ask for help on a problem — Khanmigo asks guiding questions.',
        'Use "Debate" mode to argue both sides of any topic for critical thinking.',
        'Try "Tutor me" for a structured learning session on any subject.',
      ],
      tips: '💡 Tell Khanmigo your learning goal ("I have a calculus exam in 2 weeks") for a personalized study plan.',
      pros: ['Pedagogically sound (Socratic)', 'Covers K-12 curriculum', 'Safe for children', 'Affordable'],
      cons: ['Only works within Khan Academy', 'Very conservative — won\'t write essays for you', 'Limited beyond K-12'],
      pricing: ['$4/month or $44/year'],
    }
  },

  /* ─── DATA & ANALYTICS ─── */
  {
    id: 'julius-ai', name: 'Julius AI', category: 'data', plan: 'free',
    icon: '📊', rating: 4.6, ratingCount: 9800, url: 'https://julius.ai',
    desc: 'AI data analyst — upload any CSV, Excel, or database and ask questions in plain English to get instant charts and insights.',
    tags: ['Data Analysis', 'CSV', 'Charts', 'No-Code Analytics'],
    price: 'Free + Pro $22/mo',
    guide: {
      overview: 'Julius AI lets you analyze any dataset with natural language questions — no SQL or Python needed. It generates charts, finds patterns, and explains insights.',
      steps: [
        'Go to julius.ai and sign up for free.',
        'Upload a CSV, Excel file, or connect Google Sheets.',
        'Ask questions: "What is the average sales per region?" or "Show me a trend line for revenue.".',
        'Julius generates charts and tables automatically.',
        'Ask follow-up questions to drill deeper into the data.',
        'Export charts as images or the analysis as a PDF report.',
      ],
      tips: '💡 Say "be a senior data scientist" before your questions to get more sophisticated analysis and statistical interpretations.',
      pros: ['No coding required', 'Excellent chart generation', 'Natural language queries', 'Multiple file formats'],
      cons: ['Large datasets can slow it down', 'Complex ML needs coding', 'Pro needed for more features'],
      pricing: ['Free: 3 data files', 'Pro: $22/month', 'Enterprise: Custom'],
    }
  },
  {
    id: 'obviously-ai', name: 'Obviously AI', category: 'data', plan: 'paid',
    icon: '🔬', rating: 4.4, ratingCount: 6200, url: 'https://obviously.ai',
    desc: 'Build and deploy machine learning models without code — predict customer churn, sales, and more from your data in minutes.',
    tags: ['Machine Learning', 'Predictions', 'No-Code ML', 'Business Intelligence'],
    price: 'From $75/month',
    guide: {
      overview: 'Obviously AI makes machine learning accessible to business analysts — build predictive models from your data in under a minute with no coding.',
      steps: [
        'Sign up at obviously.ai (trial available).',
        'Upload your dataset (CSV) or connect to your data source.',
        'Select the column you want to predict (e.g., "churned: yes/no").',
        'Obviously AI automatically trains multiple ML models and picks the best.',
        'See predictions on your data and understand which factors matter most.',
        'Deploy the model as an API endpoint for your applications.',
      ],
      tips: '💡 Use the "Feature Importance" chart to understand which variables drive predictions — this often reveals surprising business insights.',
      pros: ['One-click ML model training', 'No coding required', 'API deployment', 'Easy to understand results'],
      cons: ['Expensive for small businesses', 'Less control than coding ML yourself', 'Limited to tabular data'],
      pricing: ['Starter: $75/month', 'Growth: $150/month', 'Enterprise: Custom'],
    }
  },
];

// ========== NAVIGATION ==========
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    if (s.id === id) {
      s.classList.remove('exit');
      s.classList.add('active');
    } else {
      s.classList.add('exit');
      s.classList.remove('active');
      setTimeout(() => s.classList.remove('exit'), 500);
    }
  });
}

function goBack(targetId) { showScreen(targetId); }

function goToFreeOrPaid() {
  const btn = document.getElementById('explore-btn');
  btn.style.transform = 'scale(0.96)';
  setTimeout(() => { btn.style.transform = ''; showScreen('screen-freepaid'); }, 180);
}

function selectPlan(plan) {
  currentPlan = plan;
  document.getElementById('plan-badge').textContent = plan === 'free' ? '🆓 Free Tools' : '💎 Paid Tools';
  renderCategories();
  showScreen('screen-category');
}

// ========== CATEGORIES ==========
function renderCategories(filter = '') {
  const grid = document.getElementById('category-grid');
  const filtered = filter
    ? CATEGORIES.filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
    : CATEGORIES;

  grid.innerHTML = filtered.length === 0
    ? `<div class="no-results"><span class="no-results-emoji">🔍</span>No categories found for "${filter}"</div>`
    : filtered.map(cat => {
        const count = TOOLS_DB.filter(t => t.category === cat.id && t.plan === currentPlan).length;
        return `
          <div class="cat-card" style="--cat-grad: ${cat.gradient}" onclick="selectCategory('${cat.id}', '${cat.name}')">
            <span class="cat-icon">${cat.icon}</span>
            <div class="cat-name">${cat.name}</div>
            <div class="cat-count">${count} ${currentPlan} tool${count !== 1 ? 's' : ''}</div>
          </div>`;
      }).join('');
}

function filterCategories(val) { renderCategories(val); }

function selectCategory(catId, catName) {
  currentCategory = catId;
  const cat = CATEGORIES.find(c => c.id === catId);
  document.getElementById('tools-badge').textContent = `${currentPlan === 'free' ? '🆓 Free' : '💎 Paid'} • ${catName}`;
  document.getElementById('tools-heading').textContent = cat.name;
  renderTools();
  showScreen('screen-tools');
}

// ========== TOOLS ==========
function renderTools(toolsToRender = null) {
  if (!toolsToRender) {
    currentTools = TOOLS_DB
      .filter(t => t.category === currentCategory && t.plan === currentPlan)
      .sort((a, b) => b.rating - a.rating);
    filteredTools = [...currentTools];
  }

  const grid = document.getElementById('tools-grid');

  if (filteredTools.length === 0) {
    grid.innerHTML = `<div class="no-results"><span class="no-results-emoji">🛠️</span>No ${currentPlan} tools found in this category.<br>More tools coming soon!</div>`;
    return;
  }

  grid.innerHTML = filteredTools.map((tool, i) => renderToolCard(tool, i)).join('');
}

function renderToolCard(tool, index) {
  const stars = renderStars(tool.rating);
  const badge = tool.plan === 'free'
    ? `<span class="free-badge">FREE</span>`
    : `<span class="paid-badge">PRO</span>`;
  const popularBadge = (index === 0 && filteredTools.length > 1)
    ? `<div class="popular-badge">🏆 TOP RATED</div>`
    : '';

  return `
    <div class="tool-card" id="tool-${tool.id}">
      ${popularBadge}
      ${badge}
      <div class="tool-card-header">
        <div class="tool-logo">${tool.icon}</div>
        <div class="tool-info">
          <div class="tool-name">${tool.name}</div>
          <span class="tool-category-tag">${CATEGORIES.find(c => c.id === tool.category)?.name || ''}</span>
        </div>
      </div>
      <p class="tool-desc">${tool.desc}</p>
      <div class="tool-rating">
        <div class="stars">${stars}</div>
        <span class="rating-num">${tool.rating}</span>
        <span class="rating-count">(${tool.ratingCount.toLocaleString()} reviews)</span>
      </div>
      <div class="tool-tags">
        ${tool.tags.map(tag => `<span class="tool-tag">${tag}</span>`).join('')}
      </div>
      <div class="tool-actions">
        <button class="btn-guide" onclick="openGuide('${tool.id}')">📖 How to Use</button>
        <a class="btn-visit" href="${tool.url}" target="_blank" rel="noopener">🌐 Visit</a>
      </div>
    </div>`;
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<span class="star full">★</span>';
    else if (rating >= i - 0.5) html += '<span class="star half">★</span>';
    else html += '<span class="star empty">☆</span>';
  }
  return html;
}

function sortTools(by) {
  if (by === 'rating') filteredTools.sort((a, b) => b.rating - a.rating);
  else if (by === 'name') filteredTools.sort((a, b) => a.name.localeCompare(b.name));
  else if (by === 'newest') filteredTools.sort((a, b) => b.ratingCount - a.ratingCount);
  renderTools(filteredTools);
}

function filterTools(val) {
  const q = val.toLowerCase();
  filteredTools = currentTools.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.desc.toLowerCase().includes(q) ||
    t.tags.some(tag => tag.toLowerCase().includes(q))
  );
  renderTools(filteredTools);
}

// ========== GUIDE MODAL ==========
function openGuide(toolId) {
  const tool = TOOLS_DB.find(t => t.id === toolId);
  if (!tool) return;

  const guide = tool.guide;
  const prosHtml = guide.pros.map(p => `<li>✓ ${p}</li>`).join('');
  const consHtml = guide.cons.map(c => `<li>✗ ${c}</li>`).join('');
  const pricingHtml = guide.pricing.map(p => `<span class="price-tier">${p}</span>`).join('');
  const stepsHtml = guide.steps.map((s, i) => `
    <div class="guide-step">
      <div class="step-num">${i + 1}</div>
      <div class="step-text">${s}</div>
    </div>`).join('');

  document.getElementById('guide-content').innerHTML = `
    <div class="guide-header">
      <div class="guide-logo">${tool.icon}</div>
      <div class="guide-meta">
        <h2>${tool.name}</h2>
        <div class="tool-rating" style="margin-bottom:8px">
          <div class="stars">${renderStars(tool.rating)}</div>
          <span class="rating-num">${tool.rating}</span>
          <span class="rating-count">(${tool.ratingCount.toLocaleString()} reviews)</span>
        </div>
        <p class="guide-desc">${guide.overview}</p>
      </div>
    </div>

    <div class="guide-section">
      <div class="guide-section-title">📋 Step-by-Step Guide</div>
      <div class="guide-steps">${stepsHtml}</div>
    </div>

    <div class="guide-section">
      <div class="guide-tip">${guide.tips}</div>
    </div>

    <div class="guide-section">
      <div class="guide-section-title">⚖️ Pros & Cons</div>
      <div class="guide-pros-cons">
        <div class="pros-box"><h4>✅ Pros</h4><ul>${prosHtml}</ul></div>
        <div class="cons-box"><h4>❌ Cons</h4><ul>${consHtml}</ul></div>
      </div>
    </div>

    <div class="guide-section">
      <div class="guide-price-box">
        <h4>💰 Pricing</h4>
        <div class="price-tiers">${pricingHtml}</div>
      </div>
    </div>

    <a class="guide-visit-btn" href="${tool.url}" target="_blank" rel="noopener">
      🚀 Open ${tool.name} →
    </a>
  `;

  document.getElementById('guide-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeGuide(e) {
  if (e.target === document.getElementById('guide-modal')) closeGuideBtn();
}

function closeGuideBtn() {
  document.getElementById('guide-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeGuideBtn();
});

// ========== PARTICLE CANVAS ==========
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  const PARTICLE_COUNT = 80;
  const COLORS = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(236,72,153,', 'rgba(245,158,11,'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 2 + 0.5;
      this.speed = Math.random() * 0.4 + 0.1;
      this.drift = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.y -= this.speed;
      this.x += this.drift;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.opacity + ')';
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
  loop();
})();
