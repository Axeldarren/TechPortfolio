import { FileText, MessageSquareText, PenLine } from 'lucide-react';

const pages = [
  { label: 'Feature brief', icon: PenLine, text: 'Let shoppers retry a failed payment without losing their cart.' },
  { label: 'Generated draft', icon: FileText, scope: 'Keep the cart after a failed payment.', edge: 'What if the bank hasn’t responded yet?' },
  { label: 'Reviewer’s question', icon: MessageSquareText, text: 'How do we prevent a second charge if the first payment is still pending?' },
];
export default function BriefExample({ step }) {
  const item = pages[step];
  const { icon: Icon, text, label } = item;
  return (
    <div className="brief-example">
      <div className="brief-paper" key={step}>
        <span><Icon /> {label}</span>
        {item.scope ? (
          <div className="draft">
            <b>Scope</b> {item.scope}
            <b>Edge case</b> {item.edge}
          </div>
        ) : <p>“{text}”</p>}
      </div>
    </div>
  );
}
