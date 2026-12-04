/**
 * Home exercise and older-adult osteoarthritis exercise guides (30 November 2026).
 *
 * Same rules as nimtGuides.ts: every health statement comes from the NHS or
 * NICE page listed in `sources` (read on 30 November 2026). Repetition counts
 * are the NHS ones. Do not add statistics or new clinical claims without a source.
 */
import type { AnswerGuideCopy } from "@/data/answerGuides";

const CHECKED = "2026-11-30";

export const NHS_OA_TREATMENT = { name: "NHS: Osteoarthritis treatment and support", url: "https://www.nhs.uk/conditions/osteoarthritis/treatment/" };
export const NHS_OA_OVERVIEW = { name: "NHS: Osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/" };
export const NHS_SITTING = { name: "NHS: Sitting exercises", url: "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/sitting-exercises/" };
export const NHS_STRENGTH = { name: "NHS: Strength exercises", url: "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/strength-exercises/" };
export const NHS_ACTIVITY_OLDER = { name: "NHS: Physical activity guidelines for older adults", url: "https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-older-adults/" };
export const NICE_NG226 = { name: "NICE NG226: Osteoarthritis in over 16s (recommendations)", url: "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations" };

export const HOME_EXERCISES_PAGE: AnswerGuideCopy = {
  path: "/guides/home-exercises-for-arthritis",
  title: "Home Exercises for Arthritis: Gentle Chair and Standing Routines",
  h1: "Home exercises for arthritis",
  breadcrumb: "Home exercises",
  description: "Simple strength and flexibility exercises you can do at home with arthritis, based on NHS and NICE guidance. Plain steps, and when to speak to your GP.",
  answer: "Regular exercise is one of the most useful things you can do for arthritis, and you can start at home. The NHS describes gentle sitting and strength routines that need only a stable chair. Build up slowly, and speak to a GP or physiotherapist first if you have not exercised for some time.",
  updatedAt: CHECKED,
  sourceLabel: "NHS and NICE pages",
  sources: [NHS_SITTING, NHS_STRENGTH, NHS_OA_TREATMENT, NICE_NG226],
  faqs: [
    {
      question: "Will exercise make my arthritis worse?",
      answer: "The NHS says regular exercise that keeps you active and builds muscle usually helps improve osteoarthritis symptoms. NICE says joint pain may increase when you start, and that regular, consistent exercise is still good for your joints. The NHS warns that doing too much too quickly, or the wrong sort of exercise, may damage joints, so build up slowly.",
    },
    {
      question: "What do I need to do exercises at home?",
      answer: "The NHS says to choose a solid, stable chair without wheels, sit with your feet flat on the floor and your knees at right angles, wear loose comfortable clothing and keep some water handy. For the sitting routine it advises avoiding chairs with arms, because they restrict movement.",
    },
    {
      question: "How often should I do them?",
      answer: "The NHS says to try the sitting and strength exercises at least twice a week, and to combine them with flexibility and balance routines. Build up slowly and increase the repetitions gradually over time.",
    },
    {
      question: "Should I see a GP before I start?",
      answer: "The NHS says to speak to a GP first if you have not exercised for some time, or if you have medical conditions or concerns. Your GP may also refer you to a physiotherapist, who can give you an exercise plan to follow at home.",
    },
    {
      question: "What does NICE say about exercise for osteoarthritis?",
      answer: "NICE says everyone with osteoarthritis should be offered exercise tailored to their needs, such as local muscle strengthening and general aerobic fitness. It says supervised sessions can be considered, and that exercise can be combined with education or behaviour change support. NICE names exercise and weight management, where appropriate, as the core treatments, along with information and support.",
    },
    {
      question: "When should I speak to someone about my symptoms?",
      answer: "The NHS says to see your GP if you have persistent osteoarthritis symptoms, so they can confirm the diagnosis and arrange treatment. NICE advises seeking follow-up if your plan is not working within the time you agreed.",
    },
  ],
};

export const OA_OLDER_ADULTS_PAGE: AnswerGuideCopy = {
  path: "/guides/osteoarthritis-exercise-older-adults",
  title: "Gentle Exercise for Older Adults With Osteoarthritis",
  h1: "Gentle exercise for older adults with osteoarthritis",
  breadcrumb: "Exercise for older adults",
  description: "How much activity adults aged 65 and over should aim for, how to start gently with osteoarthritis and where to get a plan. Based on NHS and NICE guidance.",
  answer: "The NHS says adults aged 65 and over should be active every day, even lightly, and do strength, balance and flexibility activities on at least 2 days a week. For osteoarthritis, exercise is one of the most important treatments at any age. Start gently and agree a plan with your GP.",
  updatedAt: CHECKED,
  sourceLabel: "NHS and NICE pages",
  sources: [NHS_ACTIVITY_OLDER, NHS_OA_TREATMENT, NHS_OA_OVERVIEW, NICE_NG226],
  faqs: [
    {
      question: "How much activity should adults aged 65 and over do?",
      answer: "The NHS says to be active every day, even if it is only light activity, and to do activities that improve strength, balance and flexibility on at least 2 days a week. It also says to aim for at least 150 minutes of moderate intensity activity a week, or 75 minutes of vigorous activity if you are already active, or a mix of both, and to break up long periods of sitting or lying down.",
    },
    {
      question: "Is exercise safe with osteoarthritis?",
      answer: "The NHS says exercise is one of the most important treatments for osteoarthritis, whatever your age or fitness level, and that regular exercise that builds muscle usually helps improve symptoms. NICE says joint pain may increase when you start, and that regular, consistent exercise is still good for your joints. The NHS also advises asking your GP or physiotherapist for a plan, because too much too quickly can damage joints.",
    },
    {
      question: "What counts as light or moderate activity?",
      answer: "The NHS says light activity is moving rather than sitting or lying down, such as making a cup of tea, dusting or walking slowly. Moderate activity raises your heart rate and makes you breathe faster, and you can still talk but not sing. Examples include walking for health, water aerobics, riding a bike and dance for fitness.",
    },
    {
      question: "What counts as strengthening?",
      answer: "The NHS lists yoga, pilates, tai chi, working with resistance bands, lifting weights, carrying heavy shopping bags and body-weight exercises. It says to do them to the point where you need a short rest before repeating, and that they are in addition to your 150 minutes of aerobic activity.",
    },
    {
      question: "I am worried about falling. Can exercise help?",
      answer: "The NHS says that if you have fallen or are worried about falling, exercises to improve your strength, balance and flexibility will help make you stronger and feel more confident on your feet.",
    },
    {
      question: "When should I see a GP about joint pain?",
      answer: "The NHS says to see your GP if you have persistent symptoms. It says a GP may suspect osteoarthritis if you are 45 or older, your joint pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes. Longer morning stiffness can be a sign of rheumatoid arthritis.",
    },
  ],
};

export const EXERCISE_GUIDES: AnswerGuideCopy[] = [HOME_EXERCISES_PAGE, OA_OLDER_ADULTS_PAGE];
