import AccordionItem from "./AccordionItem";

const Accordion = ({ faqs }) => {
  return (
    <div className="accordion">
      {faqs.map((faq, i) => (
        <AccordionItem faq={faq} key={i} number={i + 1} />
      ))}
    </div>
  );
};

export default Accordion;
