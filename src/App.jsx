import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

function App() {
  const users = [
    { img: "https://plus.unsplash.com/premium_photo-1661576762314-388502b67042?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMHByb2Zlc2lvbmFsfGVufDB8fDB8fHww", intro: "", color:"royalblue", tag: "Satisfied" },
    { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzaW9uYWx8ZW58MHx8MHx8fDA%3D", intro: "", color:"green", tag: "UnderServed" },
    { img: "https://plus.unsplash.com/premium_photo-1661766386981-1140b7b37193?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2Zlc2lvbmFsfGVufDB8fDB8fHww", intro: "", color:"orange", tag: "OverServed" },
    { img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D", intro: "", color:"red", tag: "OverServed" },
    { img: "https://media.istockphoto.com/id/1746066866/photo/smiling-woman-using-digital-tablet-at-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=nxr5e9_EDpy9Yu_C4-AtL4zl0NnGAojZ4gz6G13gq5U=", intro: "", color:"purple", tag: "Trial" }
  ];

  return (
    <div>
      <Section1 users={users} />
      {/* <Section2 /> */}
    </div>
  );
}

export default App;
