import React, { useState } from "react";
import '../components/style.css'
function TabBar() {
  const tabData = [
    {
      id: 1,
      title: "Item 1",
      content: "Authorize the user data ✅",
    },
    {
      id: 2,
      title: "Item 2",
      content: "Redirect user to cart page 🛒",
    },
    {
      id: 3,
      title: "Item 3",
      content: "Create new payment for the user 💸",
    },
  ];

  const [activeTab,setActiveTab]=useState(1)
  const [isOpen,setIsOpen]=useState(true)
  const clickTabHandler=(id)=>{
    setActiveTab(id)
  }
  return (
    <>
        <button className="CloseBtn" onClick={()=> setIsOpen((s)=> !s)}>✖</button>{
            isOpen ? (
                <div className="comp">
                <div className="tab">
                  {tabData.map((tab) => (
                    <div className="tab-Header">
                      <button
                      className={activeTab=== tab.id ? "ActiveTab" : ""}
                      onClick={()=>clickTabHandler(tab.id)}
                      key={tab.id} >{tab.title}
                      </button>
                    </div>
                  ))}
                </div>
                  <div className="tab-content">{tabData[activeTab - 1].content}</div>
              </div>
            ) :(
                <div>
                    <h1>Hide Components...</h1>
                </div>
            )
        }
  
    </>

  );
}

export default TabBar;
