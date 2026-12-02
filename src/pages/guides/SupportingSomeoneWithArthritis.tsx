import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { CARER_PRACTICAL_PAGE } from "@/data/round4Guides";
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from "@/config/contact";

export default function SupportingSomeoneWithArthritis() {
  return (
    <AnswerGuideShell page={CARER_PRACTICAL_PAGE} badge="Carers">
      <p>
        If you care for a partner, parent, family member or friend with arthritis, much of your help is practical and happens at home, between appointments. This guide
        covers the day-to-day side: pain relief, flares, medicines, moving around safely and planning for bad days. For who to contact about benefits, assessments and
        medical questions, read <Link to="/guides/caring-for-someone-with-arthritis">caring for someone with arthritis: who to contact</Link>, and for money in your own
        right, <Link to="/guides/carer-support-arthritis-uk">support for carers</Link>.
      </p>

      <h2>Helping with pain relief at home</h2>
      <p>
        The most useful thing you can do is help them keep to the pain relief plan agreed with their GP or pharmacist, rather than improvising. Heat often eases stiff,
        achy joints: a warm towel, wheat bag or warm bath before activity. A cold pack (frozen peas in a tea towel, never directly on skin) can calm a hot, swollen
        joint for short spells. If they want to try a new painkiller or rub, ask a pharmacist first: they can check it is safe with their prescriptions, free and without
        an appointment.
      </p>

      <h2>Pacing the day together</h2>
      <p>
        Arthritis pain and fatigue punish the boom-and-bust pattern: doing everything on a good day, then crashing for two. You can help by spreading tasks through the
        day and week, building in rest breaks before they are exhausted, and taking over the heaviest jobs: carrying shopping, lifting laundry, opening jars. Agree
        together what a good day, an ordinary day and a bad day look like, so help steps up and down without an argument each time.
      </p>

      <h2>Helping during a flare</h2>
      <p>
        During a flare, take over more than usual, encourage rest balanced with gentle movement so joints do not seize up, and help with their usual pain relief. Most
        flares settle within a few days. Keep a note of when flares happen and anything that seemed to trigger them; it is useful at appointments.
      </p>
      <p>
        <strong>Get urgent advice from NHS 111</strong> if a joint becomes suddenly hot, red and swollen and they have a high temperature or feel very unwell: this can
        be a joint infection, which needs same-day treatment. Call 999 in an emergency.
      </p>

      <h2>Medicines: helping safely</h2>
      <p>
        Practical help with medicines is welcome: organising them, setting reminders, ordering repeat prescriptions in good time, and keeping an up-to-date list of what
        they take, which is gold at appointments and in emergencies. Never change a dose, share medicines or stop a drug because of side effects you have read about: if
        something seems wrong, call their pharmacist or GP, or NHS 111 if it is urgent.
      </p>

      <h2>Making the home easier and safer</h2>
      <p>
        Small changes reduce strain and falls risk: clear walkways and stairs, good lighting, everyday items stored within easy reach, a firm chair that is not too low,
        and aids such as tap turners, jar openers and grab rails. If they are struggling with washing, dressing, cooking or getting around the house, an occupational
        therapist can assess what would help. Ask their GP or your local council&apos;s adult social services how to arrange this, and read our{" "}
        <Link to="/guides/fall-prevention-older-adults">fall prevention guide</Link> if falls are a worry.
      </p>

      <h2>Who to call when you need advice</h2>
      <ul>
        <li>
          <strong>Our helpline</strong> on <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a> ({HELPLINE_HOURS_SHORT}) offers advice about diagnosis and benefits.
          See the <Link to="/helpline">helpline page</Link>.
        </li>
        <li>
          <strong>Carers UK&apos;s free helpline</strong> on 0808 808 7777, for support in your caring role.
        </li>
        <li>
          <strong>Their GP or pharmacist</strong> for medical and pain relief questions; <strong>NHS 111</strong> for urgent advice.
        </li>
        <li>
          <strong>Your local council</strong> for your free carer&apos;s assessment, and help at home for the person you care for.
        </li>
      </ul>
      <p>
        Our <Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines compared</Link> guide lists the other charities&apos; numbers and hours, and our{" "}
        <Link to="/guides/arthritis-peer-support">peer support guide</Link> explains groups for them, and support for you.
      </p>

      <h2>Looking after yourself</h2>
      <p>
        Caring is tiring, and your health matters too. Tell your own GP you are a carer, accept help when it is offered, and ask your council for a carer&apos;s
        assessment: it can lead to a break from caring, help at home or a local carers&apos; group. The money side is covered in{" "}
        <Link to="/guides/carer-support-arthritis-uk">support for carers</Link>: Carer&apos;s Allowance, Carer Support Payment in Scotland and carer&apos;s leave.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/caring-for-someone-with-arthritis">Caring for someone with arthritis: who to contact</Link></li>
        <li><Link to="/guides/carer-support-arthritis-uk">Support for carers: benefits and assessments</Link></li>
        <li><Link to="/guides/arthritis-peer-support">Arthritis peer support groups</Link></li>
        <li><Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines compared</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
