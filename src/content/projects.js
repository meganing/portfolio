// Descriptions and contribution statements are adapted from the Master CV.
// Card images come from each project's own repository or a screenshot of the project's own interface.
export const projects = [
  {
    title: 'Sonar Audiobooks',
    summary: 'A Thai AI audiobook experience designed to make reading more accessible for visually impaired users.',
    award: 'Winner · Beyond Green AI Pitch 2025',
    contribution: 'Researched, compared, tuned, and integrated an existing Thai OCR pipeline; developed YOLOv8/OpenCV book tracking with real-time alignment guidance and voice feedback.',
    technologies: ['Accessibility', 'OCR', 'Computer Vision'],
    poster: 'public/assets/sonar-poster.png', posterAlt: 'Sonar Audiobooks project poster', posterUrl: '', githubUrl: '', demoUrl: 'https://sonaraudiobooks.com/', tone: 'teal', order: 1
  },
  {
    title: 'Harmony Vision',
    summary: 'A collaborative augmented-reality guitar-training application with a physical feedback layer.',
    contribution: 'Implemented the Arduino/Unity hardware-interaction workflow for guitar-training feedback and contributed to UI prototyping.',
    technologies: ['AR', 'Unity', 'Arduino'],
    poster: 'public/assets/harmony.webp', posterAlt: 'Harmony Vision AR guitar training project poster', posterUrl: 'https://site.cmkl.ac.th/event/aice-undergraduate-project-showcase-spring-2024', githubUrl: '', demoUrl: '', tone: 'lime', order: 2
  },
  {
    title: 'My Happy Thai Neighborhood',
    summary: 'An interactive webtoon-based game that teaches scam awareness through Thai neighborhood stories.',
    contribution: 'Created the narrative and game design, then built a Unity prototype including the Pakorn episode and AI-generated visual content.',
    technologies: ['Game Dev', 'Unity', 'Narrative Design'],
    poster: '', posterAlt: '', posterUrl: '', githubUrl: '', demoUrl: '', tone: 'yellow', order: 3
  },
  {
    title: 'Obscura',
    summary: 'A full-stack data-anonymization tool for protecting personally identifiable information before files are shared.',
    contribution: 'Created the tool with a teammate to detect personally identifiable information and support masking or hashing before exporting anonymized files.',
    technologies: ['Full Stack', 'Privacy', 'Data'],
    poster: 'public/assets/projects/obscura-dashboard.webp', posterAlt: 'Screenshot of the Obscura dashboard with the upload area for anonymizing a CSV or Excel file', posterLabel: 'View screenshot', posterFit: 'contain', posterUrl: '', githubUrl: 'https://github.com/meganing/Obscura_ver3', demoUrl: '', tone: 'ink', order: 4
  },
  {
    title: 'Biographical Agents',
    summary: 'A conversational-AI research project focused on building and evaluating a personality-consistent agent.',
    contribution: 'Implemented Qwen2.5-7B LoRA/QLoRA fine-tuning and Gemini-assisted evaluation/DPO workflows; measured improvements across two 10-prompt experiments.',
    technologies: ['LLMs', 'LoRA', 'Evaluation'],
    poster: 'public/assets/projects/biographical-agents-architecture.webp', posterAlt: 'Architecture diagram: LoRA fine-tuning, a Gemini-scored feedback loop, and a comparison of two model adapters', posterLabel: 'View diagram', posterFit: 'contain', posterUrl: '', githubUrl: 'https://github.com/meganing/Conversational-AI-Biographical-Agents', demoUrl: '', tone: 'purple', order: 5
  },
  {
    title: 'Scam Detection Assistant',
    summary: 'An interpretable SMS scam classifier built with BERT.',
    contribution: 'Independently built the classifier with confidence scores and attention visualization for more interpretable predictions.',
    technologies: ['BERT', 'NLP', 'Explainability'],
    poster: 'public/assets/projects/scam-confusion-matrix.webp', posterAlt: 'Confusion matrix on the test set: 721 legitimate and 110 scam messages classified correctly, 6 errors', posterLabel: 'View result', posterFit: 'contain', posterUrl: '', githubUrl: 'https://github.com/meganing/Scam-Detection-Assistant-using-BERT', demoUrl: '', tone: 'coral', order: 6
  },
  {
    title: 'Personal Study Guide',
    summary: 'A Canvas-connected AI workflow for creating structured, personalized learning materials.',
    contribution: 'Actively use and develop study, assignment, and solver modes that generate materials around the learner’s current work.',
    technologies: ['AI Workflow', 'Canvas', 'Learning'],
    poster: 'public/assets/projects/study-guide-pack.webp', posterAlt: 'Screenshot of the study pack page layout the tool generates, shown for the SEN-109 course', posterLabel: 'View screenshot', posterFit: 'contain', posterUrl: '', githubUrl: 'https://github.com/meganing/Personal-Study-Guide', demoUrl: '', tone: 'yellow', order: 7
  }
];
