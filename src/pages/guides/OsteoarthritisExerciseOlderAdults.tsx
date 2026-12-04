import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { OA_OLDER_ADULTS_PAGE } from "@/data/exerciseGuides";

export default function OsteoarthritisExerciseOlderAdults() {
  return (
    <AnswerGuideShell page={OA_OLDER_ADULTS_PAGE} badge="Exercise">
      <h2>What the NHS recommends for adults aged 65 and over</h2>
      <ul>
        <li>Be physically active every day, even if it is only light activity.</li>
        <li>Do activities that improve strength, balance and flexibility on at least 2 days a week.</li>
        <li>Aim for at least 150 minutes of moderate intensity activity a week, or 75 minutes of vigorous activity if you are already active, or a mix of both.</li>
        <li>Spend less time sitting or lying down, and break up long periods of not moving.</li>
        <li>If you have fallen or are worried about falling, strength, balance and flexibility exercises can make you stronger and more confident on your feet.</li>
        <li>Speak to a GP first if you have not exercised for some time, or you have medical conditions or concerns, and match your activity to your fitness.</li>
      </ul>

      <h2>What counts as light, moderate and strengthening activity?</h2>
      <p>
        Light activity is moving rather than sitting or lying down, such as making a cup of tea, dusting or walking slowly. Moderate activity raises your heart rate and breathing, and you can still talk but not sing. NHS examples are walking for health, water aerobics, riding a bike and dance for fitness. Muscle-strengthening examples are yoga, pilates, tai chi, resistance bands, carrying heavy shopping and body-weight exercises. Strength work is in addition to the 150 minutes of aerobic activity.
      </p>

      <h2>Osteoarthritis and exercise</h2>
      <p>
        The NHS says exercise is one of the most important treatments for osteoarthritis, whatever your age or fitness level. It says your plan should combine exercises to strengthen your muscles with exercises to improve general fitness, and that exercise also helps with weight, posture and stress, which can all ease symptoms. NICE adds that joint pain may increase at first, and that regular exercise is still good for your joints. Osteoarthritis is long term and cannot be cured, but the NHS says it does not necessarily get worse over time.
      </p>

      <h2>A gentle start</h2>
      <p>
        Begin with the NHS sitting routine on our <Link to="/guides/home-exercises-for-arthritis">home exercises for arthritis</Link> page, at least twice a week, then add the NHS strength routine as you feel ready. Increase the repetitions slowly. If balance is a worry, read our guide on{" "}
        <Link to="/guides/fall-prevention-older-adults">preventing falls with arthritis</Link>.
      </p>

      <h2>Other things that can help</h2>
      <ul>
        <li>The NHS says hot or cold packs can relieve pain for some people.</li>
        <li>If a hip or knee affects your walking, supportive footwear or insoles may help, and the NHS says to hold a walking stick on the opposite side to the sore leg.</li>
        <li>A physiotherapist can help you move safely, and an occupational therapist can advise on equipment at home.</li>
        <li>Your GP can talk through pain-relief medicines. We do not give medicine advice on this page.</li>
      </ul>

      <h2>When to see a GP</h2>
      <p>
        See your GP about persistent joint pain and stiffness. The NHS says a GP may suspect osteoarthritis if you are 45 or older, your joint pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes. Longer morning stiffness can be a sign of a different condition such as rheumatoid arthritis.
      </p>
    </AnswerGuideShell>
  );
}
