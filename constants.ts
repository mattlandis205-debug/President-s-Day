
import { Task, SimStep } from './types';

export const TASKS: Task[] = [
  { 
    id: 't1', 
    title: 'The Money Man', 
    text: 'Who was GW’s right-hand man and Secretary of the Treasury?', 
    keywords: ['hamilton', 'alexander hamilton'] 
  },
  { 
    id: 't2', 
    title: 'The Primary Source', 
    text: 'Which branch of government is the ONLY one allowed to raise taxes?', 
    keywords: ['legislative', 'congress', 'house of representatives', 'house'] 
  },
  { 
    id: 't3', 
    title: 'The Map Scout', 
    text: 'Identify the state where the Whiskey Rebellion took place.', 
    keywords: ['pennsylvania', 'pa'] 
  },
  { 
    id: 't4', 
    title: 'The Royal Check', 
    text: 'How many militia troops did Washington lead west to stop the rebels?', 
    keywords: ['13000', '13,000', 'thirteen thousand'] 
  }
];

export const SIM_STEPS: SimStep[] = [
  {
    question: "CRISIS: Pennsylvania farmers are attacking tax collectors! As President, you want to stop the violence. What is your first move?",
    options: [
      { text: "Order the Regular Army to march immediately.", kingly: true, feedback: "Illegal! King George kept standing armies. You must follow the Constitution." },
      { text: "Check if a Judge agrees this is a legal emergency.", kingly: false, feedback: "Correct! You consulted Judge James Wilson to ensure your power was legal." }
    ]
  },
  {
    question: "LEGALITY: You need soldiers, but you don't have a 'Standing Army.' Where do you get your troops?",
    options: [
      { text: "Call up the State Militias (Citizen Soldiers).", kingly: false, feedback: "Correct! You asked the Governors of PA, NJ, VA, and MD for help." },
      { text: "Hire foreign mercenaries from Germany.", kingly: true, feedback: "Kingly error! That's what King George did. American leaders use American citizens." }
    ]
  },
  {
    question: "THE STANDOFF: You arrive in PA with 13,000 men. The rebels have fled. Two leaders are captured. What do you do with them?",
    options: [
      { text: "Execute them for high treason immediately.", kingly: true, feedback: "Too harsh! A tyrant rules by fear; a President rules by law and mercy." },
      { text: "Issue a Presidential Pardon to show mercy.", kingly: false, feedback: "Correct! You showed that the new government is strong but forgiving." }
    ]
  }
];
