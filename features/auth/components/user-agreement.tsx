import { Panel } from "@/components/ui/panel";

const sections = [
  { title: "Who can join.", text: "You must be 18 or older." },
  {
    title: "About this app.",
    text: "Kheun Lift is a free personal project. It may change or shut down at any time.",
  },
  {
    title: "Your videos.",
    text: "Only submit YouTube videos of your own lifts, or videos you have permission to share.",
  },
  {
    title: "Automated checks.",
    text: "When you log a lift, we send its YouTube link to Google's Gemini API to check what the video shows. Google may use this content to improve its products, and its reviewers may see it. Videos unrelated to lifting may be rejected automatically. If this is a mistake, log the lift again and an admin will review it.",
  },
  {
    title: "What others can see.",
    text: "Members can see your username, photo, gender, height, body weight, weight class and verified lifts. They cannot see your email or date of birth. Anyone who has the link to your photo can open it, even without an account. Admins can see your account details and every lift you log.",
  },
  {
    title: "Deleting your data.",
    text: "Deleted lifts are hidden, and kept until you delete your account. Deleting your account removes your profile, photo and lifts.",
  },
  {
    title: "Your safety.",
    text: "Kheun Lift does not give medical or coaching advice. You lift at your own risk.",
  },
  {
    title: "Our responsibility.",
    text: "Kheun Lift is provided as is, and we cannot promise that it will always be secure or available. As far as the law allows, we are not responsible for any loss or damage from using it, including data leaks.",
  },
];

export function UserAgreement() {
  return (
    <Panel title="User Agreement">
      <ol className="list-decimal space-y-3 pl-5 text-sm text-muted">
        {sections.map(({ title, text }) => (
          <li key={title}>
            <strong className="font-semibold text-foreground">{title}</strong> {text}
          </li>
        ))}
      </ol>
    </Panel>
  );
}
