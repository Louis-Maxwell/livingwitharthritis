import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext, NHS_ACTIVITY_ADULTS, PREVENT_ARTHRITIS_PAGE, NHS_OA, NHS_RA, NHS_GOUT, NHS_ARTHRITIS, NICE_NG100 } from "@/data/answerGuides";

export default function CanArthritisBePrevented() {
  return (
    <AnswerGuideShell page={PREVENT_ARTHRITIS_PAGE} badge="Prevention">
      <h2>Can you prevent osteoarthritis?</h2>
      <p>
        The <a href={NHS_OA.url} {...ext}>NHS</a> says it is not possible to prevent osteoarthritis altogether, but you may be able to lower your risk by avoiding injury and living a healthy lifestyle.
      </p>
      <ul>
        <li><strong>Stay active:</strong> aim for at least 150 minutes of moderate aerobic activity a week, such as cycling or fast walking, plus strength exercises on 2 or more days a week that work the major muscle groups.</li>
        <li><strong>Avoid overloading joints:</strong> exercise or a job that puts frequent strain on your joints can increase your risk.</li>
        <li><strong>Posture:</strong> keep a good posture and avoid staying in the same position for too long. If you work at a desk, set your chair at the right height and take regular breaks to move around.</li>
        <li><strong>Weight:</strong> being overweight or obese increases the strain on your joints. If you are overweight, losing weight may lower your chances of developing osteoarthritis.</li>
      </ul>
      <p>
        For the knee in particular, read our <Link to="/blog/preventing-knee-osteoarthritis-uk">knee osteoarthritis prevention review</Link>. For everyday muscle and joint health, see our <Link to="/guides/preventative-msk-health">preventative muscle and joint health guide</Link>.
      </p>

      <h2>What increases the risk of osteoarthritis?</h2>
      <p>The NHS lists these risk factors. Some can be changed and some cannot.</p>
      <ul>
        <li>joint injury, especially overusing a joint before it has healed after an injury or operation</li>
        <li>other conditions that damage a joint, such as rheumatoid arthritis or gout</li>
        <li>getting older</li>
        <li>family history</li>
        <li>obesity</li>
        <li>being a woman</li>
      </ul>

      <h2>Can you prevent rheumatoid arthritis?</h2>
      <p>
        Rheumatoid arthritis is an autoimmune condition: the immune system attacks the lining of the joints by mistake. The <a href={NHS_RA.url} {...ext}>NHS</a> says it is not clear what triggers this, but your risk is higher if you are a woman, have a family history of rheumatoid arthritis, or smoke.
      </p>
      <p>
        Diagnosing it quickly matters, because early treatment can stop it getting worse and reduce the risk of joint damage. See a GP if you have joint pain, swelling and stiffness, especially stiffness lasting more than 30 minutes after waking. Newly diagnosed? Read <Link to="/guides/newly-diagnosed-rheumatoid-arthritis">what to do after a rheumatoid arthritis diagnosis</Link>.
      </p>

      <h2>Can you prevent gout attacks?</h2>
      <p>
        The <a href={NHS_GOUT.url} {...ext}>NHS</a> says healthy lifestyle choices may stop or reduce further gout attacks:
      </p>
      <ul>
        <li>try to lose weight if you are overweight, but avoid crash diets</li>
        <li>eat a healthy diet; your doctor may give you a list of foods to include or limit</li>
        <li>have some alcohol-free days each week and try not to drink more than 14 units a week</li>
        <li>drink plenty of fluids to avoid getting dehydrated</li>
        <li>exercise regularly, but avoid intense exercise or putting lots of pressure on joints</li>
        <li>try to quit smoking, and cut down on sugary drinks and snacks</li>
      </ul>
      <p>If you are prescribed medicine to lower uric acid, the NHS says to keep taking it regularly, even when you have no symptoms. See our <Link to="/conditions/gout">gout guide</Link>.</p>

      <h2>Can you stop arthritis getting worse?</h2>
      <p>
        The NHS says osteoarthritis is long-term and cannot be cured, but it does not necessarily get worse over time and can sometimes gradually improve. Regular exercise, losing weight if you are overweight, suitable footwear and devices that reduce strain on your joints can help mild symptoms.
      </p>
      <p>
        For rheumatoid arthritis, <a href={NICE_NG100.url} {...ext}>NICE</a> recommends starting a disease-modifying medicine as soon as possible, ideally within 3 months of persistent symptoms. The <a href={NHS_ARTHRITIS.url} {...ext}>NHS</a> also advises regular low-impact exercise, a healthy, balanced diet, keeping to a healthy weight, not smoking and not drinking too much alcohol.
      </p>
      <h2 id="protect-your-joints">Protect your joints if you sit at a desk</h2>
      <p>
        The <a href={NHS_OA.url} {...ext}>NHS</a> advice on lowering the risk of osteoarthritis includes keeping good posture, not staying in the same position for too long, and, if you work at a desk, making sure your chair is at the correct height and taking regular breaks to move around.
        The <a href={NHS_ACTIVITY_ADULTS.url} {...ext}>NHS physical activity guidelines</a> also advise reducing time spent sitting or lying down and breaking up long periods of not moving with some activity.
      </p>

      <h2>A simple weekly plan for joint health</h2>
      <p>This plan puts the NHS guidelines for adults into a week. Speak to a GP first if you have not exercised for some time or have a health condition.</p>
      <table>
        <thead>
          <tr><th scope="col">What</th><th scope="col">How much (NHS guidelines)</th><th scope="col">Ideas</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Moderate aerobic activity</th><td>At least 150 minutes a week, or 75 minutes of vigorous activity</td><td>Brisk walking, cycling or swimming, spread over 4 to 5 days a week or every day</td></tr>
          <tr><th scope="row">Strength exercises</th><td>At least 2 days a week, working all the major muscle groups</td><td><Link to="/exercises">Home exercises</Link>, resistance bands, carrying heavy shopping bags</td></tr>
          <tr><th scope="row">Balance and flexibility (65 and over)</th><td>Activities that improve strength, balance and flexibility on at least 2 days a week</td><td><Link to="/exercises/tai-chi-for-arthritis">Tai chi</Link>, NHS balance exercises</td></tr>
          <tr><th scope="row">Less sitting</th><td>Break up long periods of not moving</td><td>Get up and move around regularly, especially if you work at a desk</td></tr>
        </tbody>
      </table>

      <p>
        Practical next steps: <Link to="/exercises">free arthritis exercises for home</Link>, our <Link to="/guides/diet">arthritis diet guide</Link> and <Link to="/guides/what-causes-joint-pain">what causes joint pain</Link>.
      </p>
    </AnswerGuideShell>
  );
}
