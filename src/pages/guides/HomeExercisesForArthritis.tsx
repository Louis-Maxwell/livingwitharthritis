import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { HOME_EXERCISES_PAGE } from "@/data/exerciseGuides";

export default function HomeExercisesForArthritis() {
  return (
    <AnswerGuideShell page={HOME_EXERCISES_PAGE} badge="Exercise">
      <h2>Will exercise make my joints worse?</h2>
      <p>
        Many people worry that exercise will make pain and stiffness worse. The NHS says regular exercise that keeps you active and builds muscle usually helps improve osteoarthritis symptoms. NICE tells clinicians to explain that joint pain may increase when you first start, and that regular, consistent exercise is still good for your joints. Keeping it up over the long term is linked with less pain and better day-to-day function.
      </p>
      <p>
        The NHS also warns that doing too much too quickly, or the wrong sort of exercise, may damage joints. That is why you build up slowly and ask your GP or a physiotherapist for a plan that fits you.
      </p>

      <h2>Before you start</h2>
      <ul>
        <li>If you have not exercised for some time, or you have medical conditions or concerns, speak to a GP first.</li>
        <li>Use a solid, stable chair without wheels. Sit with your feet flat on the floor and your knees at right angles. For the sitting routine, avoid chairs with arms, because arms restrict movement.</li>
        <li>Wear loose, comfortable clothing and keep some water nearby.</li>
        <li>Build up slowly. Add repetitions gradually over time.</li>
        <li>Try these routines at least twice a week, alongside flexibility and balance routines.</li>
      </ul>

      <h2>Sitting routine</h2>
      <table>
        <caption className="sr-only">NHS sitting exercises with repetitions</caption>
        <thead>
          <tr><th scope="col">Exercise</th><th scope="col">How</th><th scope="col">NHS repetitions</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Chest stretch</th><td>Sit upright, shoulders back and down, arms out to the sides. Gently push your chest forward and up.</td><td>Hold 5 to 10 seconds, 5 times</td></tr>
          <tr><th scope="row">Upper-body twist</th><td>Cross your arms and reach for your shoulders. Turn your upper body to one side as far as is comfortable, without moving your hips.</td><td>Hold 5 seconds, 5 times each side</td></tr>
          <tr><th scope="row">Hip marching</th><td>Hold the sides of the chair. Lift one knee as far as is comfortable and put your foot down with control.</td><td>5 lifts with each leg</td></tr>
          <tr><th scope="row">Ankle stretch</th><td>Straighten one leg with your foot off the floor. Point your toes away from you, then back towards you.</td><td>2 sets of 5 with each foot</td></tr>
          <tr><th scope="row">Neck rotation</th><td>Sit upright with your shoulders down. Slowly turn your head towards one shoulder as far as is comfortable.</td><td>Hold 5 seconds, 3 times each side</td></tr>
        </tbody>
      </table>

      <h2>Strength routine</h2>
      <table>
        <caption className="sr-only">NHS strength exercises with repetitions</caption>
        <thead>
          <tr><th scope="col">Exercise</th><th scope="col">How</th><th scope="col">NHS repetitions</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Sit-to-stand</th><td>Sit on the edge of the chair and lean slightly forward. Stand up slowly using your legs, not your arms, then sit back down slowly.</td><td>5 repetitions. The slower the better.</td></tr>
          <tr><th scope="row">Mini-squats</th><td>Rest your hands on the back of the chair. Slowly bend your knees as far as is comfortable with your back straight, then come up squeezing your buttocks.</td><td>5 repetitions</td></tr>
          <tr><th scope="row">Calf raises</th><td>Rest your hands on the back of a chair. Lift both heels off the floor slowly, as far as is comfortable.</td><td>See the NHS strength exercises page</td></tr>
        </tbody>
      </table>
      <p>
        The NHS pages show each move with photos, so check them before you start. If you are an older adult, our guide to{" "}
        <Link to="/guides/osteoarthritis-exercise-older-adults">gentle exercise for older adults with osteoarthritis</Link> covers how much activity the NHS recommends. For specific joints, see{" "}
        <Link to="/guides/knee-exercises-for-osteoarthritis">knee exercises</Link>,{" "}
        <Link to="/guides/hip-exercises-for-osteoarthritis">hip exercises</Link> and{" "}
        <Link to="/guides/hand-exercises-arthritis">gentle hand exercises</Link>.
      </p>

      <h2>What NICE says about exercise</h2>
      <p>
        For everyone with osteoarthritis, NICE says to offer exercise tailored to the person, such as local muscle strengthening and general aerobic fitness. It says supervised exercise sessions can be considered, and that exercise can be combined with education or behaviour change support. The core treatments are exercise and weight management, where appropriate, along with information and support.
      </p>

      <h2>When to speak to someone</h2>
      <p>
        See your GP if osteoarthritis symptoms keep going, so they can confirm the diagnosis and arrange treatment. Your GP may refer you to a physiotherapist or an occupational therapist for a plan or equipment. If your plan is not working within the time you agreed, NICE advises seeking follow-up.
      </p>
    </AnswerGuideShell>
  );
}
