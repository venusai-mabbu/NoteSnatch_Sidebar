// if (!document.getElementById("customSidebar")) {
//   const sidebar = document.createElement("div");
//   sidebar.id = "customSidebar";
//   sidebar.innerHTML = `
//     <div id="sidebarHeader">
//       <span>📋 Tasks</span>
//       <button id="closeSidebar">✖</button>
//     </div>
//     <div id="sidebarContent">
//       <input type="text" id="taskInput" placeholder="Add task..." />
//       <button id="addTask">Add</button>
//       <ul id="taskList"></ul>
//     </div>
//   `;
//   document.body.appendChild(sidebar);

//   // CSS
//   const style = document.createElement("style");
//   style.innerHTML = `
//     #customSidebar {
//       position: fixed;
//       top: 0;
//       right: 0;
//       width: 260px;   /* 👈 slim width */
//       height: 100%;
//       background: #f8f9fa;
//       border-left: 2px solid #ccc;
//       box-shadow: -2px 0 5px rgba(0,0,0,0.1);
//       font-family: sans-serif;
//       z-index: 999999;
//       transition: width 0.3s ease;
//     }
//     #sidebarHeader {
//       display: flex;
//       justify-content: space-between;
//       align-items: center;
//       padding: 10px;
//       background: #007bff;
//       color: white;
//       font-weight: bold;
//     }
//     #sidebarContent {
//       padding: 10px;
//     }
//     #taskInput {
//       width: 70%;
//       padding: 5px;
//     }
//     #addTask {
//       padding: 5px 10px;
//       margin-left: 5px;
//     }
//     #taskList {
//       margin-top: 10px;
//       padding: 0;
//       list-style: none;
//     }
//     #taskList li {
//       padding: 6px;
//       border-bottom: 1px solid #ddd;
//     }
//     #closeSidebar {
//       background: transparent;
//       border: none;
//       color: white;
//       cursor: pointer;
//       font-size: 16px;
//     }
//   `;
//   document.head.appendChild(style);

//   // Close button
//   document.getElementById("closeSidebar").onclick = () => {
//     sidebar.remove();
//   };
// }
