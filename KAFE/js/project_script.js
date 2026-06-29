const project_name = document.querySelector(".project-name");
const project_pay = document.querySelector(".project-pay");

const container = document.querySelector(".main-box table tbody");

fetch("Data.json").then(response => response.json()).then(data => {
    container.innerHTML = "";  // 清空现有内容
    
    Object.entries(data.projects).forEach(([name, pay]) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td class="project-name">${name}</td>
            <td class="project-pay">${pay}</td>
        `;
        container.appendChild(tr);
    });
});