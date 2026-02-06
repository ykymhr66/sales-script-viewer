// Master data file - combines all sections
import { sections } from './sections1';
import { section3Continued } from './sections2';
import { section4, section4Benefits } from './sections3';
import { section4Story, section4Objections } from './sections4';
import { section4ServiceDetails, section4AI, section4Training } from './sections5';
import { section4Schedule, section5 } from './sections6';
import { section6, section6QA } from './sections7';
import section7 from './sections8';

// Combine all sections in order
export const allSections = [
    ...sections,          // Sections 1-3: Opening, Self-intro, Hearing
    section3Continued,    // Section 3b: Deep dive questions
    section4,             // Section 4: Uchidori proposal intro
    section4Benefits,     // Section 4b: 5 benefits of insourcing
    section4Story,        // Section 4c: Storytelling
    section4Objections,   // Section 4d: Objection handling
    section4ServiceDetails, // Section 4e: Service details
    section4AI,           // Section 4f: Uchidori AI
    section4Training,     // Section 4g: Training and support
    section4Schedule,     // Section 4h: Schedule and plans
    section5,             // Section 5: Pricing
    section6,             // Section 6: FAQ
    section6QA,           // Section 6b: Q&A
    section7              // Section 7: Closing
];

export default allSections;
