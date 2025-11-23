import { Strand } from './types';

export const TEXT_STUDY_OPTIONS = [
  "Romeo and Juliet (Shakespeare) - Play",
  "To Kill a Mockingbird (Harper Lee) - Novel",
  "The Hate U Give (Angie Thomas) - Novel",
  "Lord of the Flies (William Golding) - Novel",
  "An Inspector Calls (J.B. Priestley) - Play",
  "Animal Farm (George Orwell) - Novella",
  "Whale Rider (Witi Ihimaera) - Novel",
  "Noughts & Crosses (Malorie Blackman) - Novel",
  "Macbeth (Shakespeare) - Play",
  "The Book Thief (Markus Zusak) - Novel",
  "A Midsummer Night's Dream (Shakespeare) - Play",
  "Selected War Poetry (Wilfred Owen, Siegfried Sassoon) - Poetry",
  "I Am Malala (Malala Yousafzai) - Non-fiction",
  "Hidden Figures (Margot Lee Shetterly) - Non-fiction",
  "Maori Myths and Legends (Various) - Traditional Storytelling"
];

export const TEXT_KNOWLEDGE_OPTIONS = [
  "Theme",
  "Characterization",
  "Setting",
  "Narrative Perspective (Point of View)",
  "Plot Structure",
  "Symbolism",
  "Motif",
  "Genre Conventions",
  "Context (Historical, Social, Cultural)",
  "Dialogue",
  "Conflict (Internal/External)",
  "Imagery",
  "Tone",
  "Style",
  "Irony"
];

export const TEXT_PRACTICES_OPTIONS = [
  "Close Reading",
  "Textual Analysis",
  "Essay Writing",
  "Comparative Analysis",
  "Creative Response",
  "Annotating Text",
  "Critical Thinking",
  "Identifying textual evidence",
  "Discussing authorial intent",
  "Connecting texts to personal experience",
  "Analyzing structure and form",
  "Developing a thesis statement",
  "Oral Presentation",
  "Visual representation of text",
  "Peer Review and Feedback"
];

export const LANG_KNOWLEDGE_OPTIONS = [
  "Grammar (Parts of speech, sentence structure)",
  "Syntax (Word order, sentence types)",
  "Semantics (Meaning, connotation, denotation)",
  "Phonetics (Sounds, rhythm, rhyme)",
  "Etymology (Word origins, history)",
  "Morphology (Word formation, prefixes, suffixes)",
  "Punctuation (Rules and rhetorical effect)",
  "Figurative Language (Metaphor, simile, personification)",
  "Rhetorical Devices (Ethos, pathos, logos)",
  "Register (Formal vs. informal language)",
  "Dialect and Idiolect (Regional/personal language patterns)",
  "Tone and Mood (Atmosphere and attitude)"
];

export const LANG_PRACTICES_OPTIONS = [
  "Analysing sentence structure for effect",
  "Identifying and explaining figurative language",
  "Exploring word origins and changes in meaning",
  "Understanding tone and voice in different contexts",
  "Comparative analysis of language use",
  "Transforming texts for different audiences",
  "Editing and refining writing for clarity",
  "Using rhetorical questions and persuasive techniques",
  "Analyzing the impact of punctuation choices",
  "Creative application of grammatical rules",
  "Deconstructing speeches for rhetorical impact"
];

export const CURRICULUM_DATA: Strand[] = [
  {
    id: 'text-studies',
    title: 'Text Studies',
    subStrands: [
      {
        id: 'features-of-text',
        title: 'Features of Text',
        content: {
          9: {
            knowledge: [
              "Text forms and genres are selected and adapted by authors to achieve specific purposes.",
              "Tropes are recurring features of text that authors use to shape meaning and guide audience expectations.",
              "Characterisation, plot, setting, ideas, narrative perspective, trope, language, style, and structure are key tools authors use.",
              "Features of text can be examined individually and together to support interpretation.",
              "Media and digital media texts use deliberate language, structure, and multimodal features."
            ],
            practices: [
              "Examining features of text across a range of forms (novel, poetry, short story, drama, film, non-fiction, oral, visual, media).",
              "Comparing how features are used across different forms and genres to shape meaning.",
              "Evaluating how effectively features are used to communicate ideas."
            ]
          },
          10: {
            knowledge: [
              "Text forms and genres are selected and adapted by authors to achieve specific purposes. (Consolidated)",
              "Tropes are recurring features of text that authors use to shape meaning. (Consolidated)",
              "Characterisation, plot, setting, ideas, narrative perspective, trope, language, style, and structure are key tools. (Consolidated)",
              "Features of text can be examined individually and together. (Consolidated)",
              "Media and digital media texts use deliberate language, structure, and multimodal features. (Consolidated)"
            ],
            practices: [
              "Examining features of text across a range of forms (novel, poetry, short story, drama, film, non-fiction, oral, visual, media). (Consolidated)",
              "Comparing how features are used across different forms and genres to shape meaning. (Consolidated)",
              "Evaluating how effectively features are used to communicate ideas. (Consolidated)"
            ]
          }
        }
      },
      {
        id: 'context-and-purpose',
        title: 'Context and Purpose',
        content: {
          9: {
            knowledge: [
              "A text is influenced by its historical, cultural, and social contexts.",
              "A literary tradition is the collective body of works, styles, and conventions of a culture/period.",
              "New Zealand has a distinctive national literary tradition reflecting our context.",
              "Understanding context provides deeper insights into themes and purpose.",
              "Authors have specific purposes for writing; this influences their choices.",
              "Evidence within a text can be used to support interpretations of purpose.",
              "Misinformation, disinformation, and malinformation can appear in texts."
            ],
            practices: [
              "Examining the literary, historical, cultural, and social context of a text.",
              "Drawing conclusions about an author's purpose by examining content, structure, language, and style.",
              "Identifying and interpreting explicit and implicit perspectives.",
              "Interpreting evidence to support conclusions about purpose.",
              "Identifying misinformation, disinformation, and malinformation."
            ]
          },
          10: {
            knowledge: [
              "A text is influenced by its historical, cultural, and social contexts. (Consolidated)",
              "New Zealand has a distinctive national literary tradition. (Consolidated)",
              "Understanding context provides deeper insights. (Consolidated)",
              "Authors have specific purposes for writing. (Consolidated)",
              "Evidence within a text can be used to support interpretations. (Consolidated)",
              "Misinformation, disinformation, and malinformation can appear in texts. (Consolidated)"
            ],
            practices: [
              "Analysing the relationship between a text and its context, identifying how it reflects/contests dominant values.",
              "Examining how an author may use tropes to deliberately place a text within a literary tradition.",
              "Evaluating the impact of misinformation, disinformation, and malinformation by analysing language, credibility, and purpose."
            ]
          }
        }
      },
      {
        id: 'interpretations-connections',
        title: 'Interpretations and Connections',
        content: {
          9: {
            knowledge: [
              "Texts and their meanings are not static — interpretation can shift across time, language, and place.",
              "Connections can be made between a text and other texts, personal experiences, and the wider world.",
              "Texts by authors from New Zealand may connect to both global and unique NZ literary traditions.",
              "Interpretations are strengthened when supported by evidence.",
              "A reader’s own historical, cultural, and social background can influence interpretation."
            ],
            practices: [
              "Examining connections between a text and other texts, personal experiences, and the wider world.",
              "Analysing factors that lead to varied interpretations among readers.",
              "Supporting connections and interpretations with specific evidence from a text."
            ]
          },
          10: {
            knowledge: [
              "Texts and their meanings are not static. (Consolidated)",
              "Connections can be made between a text and other texts. (Consolidated)",
              "Texts by authors from New Zealand may connect to both global and unique NZ traditions. (Consolidated)",
              "Interpretations are strengthened when supported by evidence. (Consolidated)",
              "A reader’s own background can influence interpretation. (Consolidated)"
            ],
            practices: [
              "Examining how authors draw on and connect different literary traditions to enrich meaning.",
              "Exploring cultural perspectives, such as pūrākau and short stories from other cultural contexts.",
              "Supporting connections and interpretations with specific evidence. (Consolidated)"
            ]
          }
        }
      },
      {
        id: 'response-to-texts',
        title: 'Response to Texts',
        content: {
          9: {
            knowledge: [
              "Personal responses to a text may provide information about ourselves and others.",
              "Personal responses are shaped by individual experiences, cultural backgrounds, and social contexts.",
              "Reading purpose influences response (pleasure vs analysis).",
              "Response can be developed individually and collaboratively.",
              "Response to text may change over time.",
              "Texts can be responded to in a wide range of formats (written, visual, oral, digital).",
              "Response to text can be public or private."
            ],
            practices: [
              "Expressing personal responses to texts in varied formats (e.g., podcasts, video essays).",
              "Engaging respectfully with differing responses and multiple viewpoints.",
              "Considering various viewpoints to refine their own interpretation."
            ]
          },
          10: {
            knowledge: [
              "Personal responses may provide information about ourselves and others. (Consolidated)",
              "Personal responses are shaped by individual experiences and contexts. (Consolidated)",
              "Reading purpose influences response. (Consolidated)",
              "Response can be developed individually and collaboratively. (Consolidated)",
              "Response to text may change over time. (Consolidated)",
              "Texts can be responded to in a wide range of formats. (Consolidated)",
              "Response to text can be public or private. (Consolidated)"
            ],
            practices: [
              "Expressing personal responses to texts in varied formats. (Consolidated)",
              "Engaging respectfully with differing responses. (Consolidated)",
              "Considering various viewpoints to refine interpretation and identify deeper layers of meaning."
            ]
          }
        }
      }
    ]
  },
  {
    id: 'language-studies',
    title: 'Language Studies',
    subStrands: [
      {
        id: 'audience-purpose',
        title: 'Crafting Texts: Audience and Purpose',
        content: {
          9: {
            knowledge: [
              "Considering an audience involves analysing characteristics (age, interests) and anticipating expectations.",
              "Clarifying purpose means recognising communicative intention.",
              "Text conventions vary across forms, modes and disciplines.",
              "Planning strategies (brainstorming, outlining) can be adapted to enhance clarity.",
              "Writers use feedback to evaluate and refine texts."
            ],
            practices: [
              "Determining the audience and purpose and using this to guide planning.",
              "Using planning techniques to organise ideas effectively.",
              "Applying language, structural, and stylistic features to create texts.",
              "Reflecting on effectiveness and making adjustments."
            ]
          },
          10: {
            knowledge: [
              "Considering an audience involves analysing characteristics and anticipating expectations. (Consolidated)",
              "Clarifying purpose means recognising communicative intention. (Consolidated)",
              "Text conventions vary across forms, modes and disciplines. (Consolidated)",
              "Planning strategies can be adapted to enhance clarity. (Consolidated)",
              "Writers use feedback to evaluate and refine texts. (Consolidated)"
            ],
            practices: [
              "Making strategic planning decisions reflecting purpose, audience, and form demands.",
              "Applying and adapting features of different text forms.",
              "Evaluating effectiveness using feedback and self-assessment to make targeted revisions."
            ]
          }
        }
      },
      {
        id: 'discursive-texts',
        title: 'Discursive Texts',
        content: {
          9: {
            knowledge: [
              "Discursive texts explore, discuss, or reflect on ideas and viewpoints.",
              "Purposes include: analyse, reflect, explore, speculate.",
              "Language features (rhetorical questions, modality) and structural features shape how ideas are conveyed."
            ],
            practices: [
              "Planning and developing a sequence of ideas.",
              "Using appropriate features for a selected audience.",
              "Supporting ideas with well-chosen details and citations.",
              "Presenting multiple perspectives clearly and logically."
            ]
          },
          10: {
            knowledge: [
              "Discursive texts explore, discuss, or reflect on ideas. (Consolidated)",
              "Purposes include: analyse, reflect, explore, speculate. (Consolidated)",
              "Language features and structural features shape how ideas are conveyed. (Consolidated)"
            ],
            practices: [
              "Refining planning by developing detailed outlines.",
              "Comparing and connecting multiple perspectives showing how ideas support/challenge one another.",
              "Using rhetorical appeals to present and refute counter-arguments."
            ]
          }
        }
      },
      {
        id: 'persuasive-texts',
        title: 'Persuasive Texts',
        content: {
          9: {
            knowledge: [
              "Persuasive texts aim to convince the reader to agree, act, or believe.",
              "Use of pathos, logos, and ethos.",
              "Organising reasons and evidence logically strengthens arguments.",
              "Persuasive conclusions restate key points and leave a strong impression."
            ],
            practices: [
              "Anticipating and responding to opposing positions.",
              "Using narrative techniques when crafting creative texts (structure, character).",
              "Evaluating and revising content for effectiveness."
            ]
          },
          10: {
            knowledge: [
              "Persuasive texts aim to convince the reader. (Consolidated)",
              "Use of pathos, logos, and ethos. (Consolidated)",
              "Providing evidence to undermine opposing sides strengthens position.",
              "Rhetorical devices (hyperbole, anecdote) shape meaning and enhance communication."
            ],
            practices: [
              "Combining narrative techniques to shape structure, reveal character, build tension.",
              "Establishing a voice, modifying language/tone to suit form/genre.",
              "Participating in peer reviews with constructive feedback."
            ]
          }
        }
      },
      {
        id: 'literary-essays',
        title: 'Literary Essays',
        content: {
          9: {
            knowledge: [
              "A literary essay is a structured form used to communicate interpretations of a text.",
              "Follows a clear structure: Introduction (thesis), Body Paragraphs (evidence), Conclusion."
            ],
            practices: [
              "Developing a clear thesis statement.",
              "Beginning paragraphs with topic sentences.",
              "Using relevant quotations and examples.",
              "Explaining how evidence supports the argument."
            ]
          },
          10: {
            knowledge: [
              "A literary essay is a structured form used to communicate interpretations. (Consolidated)",
              "Follows a clear structure. (Consolidated)"
            ],
            practices: [
              "Developing a thesis statement that links multiple features (theme, character, technique).",
              "Structuring body paragraphs to build a cohesive argument.",
              "Using contextual knowledge to support discussion.",
              "Providing a succinct conclusion reinforcing key insights."
            ]
          }
        }
      },
      {
        id: 'oral-communication',
        title: 'Oral Communication',
        content: {
          9: {
            knowledge: [
              "Presentations take many forms (inform, entertain, persuade).",
              "Individual presentation requires understanding audience, selecting form, clear organisation.",
              "Interactive formats require defending positions, providing evidence, respectful tone.",
              "Rich spoken traditions (mihi, pepeha, whaikōrero) shape NZ communication."
            ],
            practices: [
              "Communicating clearly, developing shifts in tone, pace, and volume.",
              "Selecting forms that support the message and reflect cultural relevance.",
              "Ordering ideas and using structural devices.",
              "Using questioning techniques to clarify and summarise."
            ]
          },
          10: {
            knowledge: [
              "Presentations take many forms. (Consolidated)",
              "Individual presentation requires understanding audience and tailoring content. (Consolidated)",
              "Interactive formats require defending positions and providing evidence. (Consolidated)",
              "Rich spoken traditions shape NZ communication. (Consolidated)"
            ],
            practices: [
              "Communicating clearly and expressively, adopting deliberate shifts.",
              "Structuring presentations logically, combining sources.",
              "Presenting detailed ideas using sophisticated language.",
              "Using questioning to assess validity and bias."
            ]
          }
        }
      }
    ]
  }
];