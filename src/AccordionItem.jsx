import { useState } from "react";

const AccordionItem = ({ faq, number }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  const { title, text } = faq;
  return (
    <div className={isOpen ? "open item" : "item"} onClick={handleOpen}>
      <p className="number">{number < 9 ? `0${number}` : `${number}`}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{text}</div>}
    </div>
  );
};

export default AccordionItem;
