const AccordionItem = ({ faq, handleOpen, isOpenID }) => {
  const { title, text, id } = faq;
  const isOpen = isOpenID === id; //ei kahne muloto check krtesi je amr click kra id ta amr set kra id r soman kina
  /*সহজ analogy 🍪
ভাব Accordion মানে বিস্কুটের বাক্স।
বাক্সে ১০টা বিস্কুট আছে।
মা (Accordion) বলে দিচ্ছে: "২ নাম্বার বিস্কুটটা খোলা আছে।"
এখন প্রতিটা বিস্কুট (AccordionItem) দেখে নেয় —
👉 “আমি কি ২ নাম্বার? যদি হ্যাঁ, আমি খোলা হবো। না হলে বন্ধ থাকব।” */

  return (
    <div
      className={isOpen ? "open item" : "item"}
      onClick={() => handleOpen(id)}
    >
      <p className="number">{id < 9 ? `0${id}` : `${id}`}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      <div className="content-box">{text}</div>
    </div>
  );
};

export default AccordionItem;
