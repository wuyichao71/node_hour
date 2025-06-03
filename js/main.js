
async function main() {
    let user = await loadUser("data/userid.json");
    let projects = await loadProject("project");
    drawSection(projects, user);
}

const drawSection = (projects, user) => {
    const body = document.getElementById("body");
    for (project of projects) {
        let dataInfo = handleNHData(project);
        drawSectionPerProject(body, project, dataInfo, user);
        drawPicture(dataInfo, project, user);
    }
}

const drawSectionPerProject = (body, project, dataInfo, user) => {
    const section = document.createElement("section");
    section.appendChild(makeHeader(project.name));
    section.appendChild(makeTable(project, dataInfo, user));
    body.appendChild(section);
}

const makeHeader = (title) => {
    const header = document.createElement("h2");
    header.innerText = "PROJECT: " + title;
    return header;
}

const makeTable = (project, dataInfo, user) => {
    const table = document.createElement("table");
    let colspan = makeNHHeader(table, user);
    makeNHData(table, project["data1"], dataInfo.time1, dataInfo.used1, dataInfo.expected1, colspan, "1ST TERM");
    makeNHData(table, project["data2"], dataInfo.time2, dataInfo.used2, dataInfo.expected2, colspan, "2ND TERM");

    return table;
}

const makeNHHeader = (table, user) => {
    let colspan = 0;
    // header
    let tr = addElement(table, "tr");
    colspan++;
    addElement(tr, "th", "date");

    for (u of user) {
        let text = u.id;
        if (u.label.length != 0) {
            text += " (" + u.label + ")";
        }
        addElement(tr, "th", text);
        colspan++;  
    }
    addElement(tr, "th", "used");
    addElement(tr, "th", "expected");
    colspan += 2;
    return colspan;
}

const makeNHData = (table, data, timeList, usedList, expectedList, colspan, text) => {
    // head
    tr = addElement(table, "tr");
    addElement(tr, "th", text, colspan);
    // data
    let i = 0;
    for (nhList of data) {
        tr = addElement(table, "tr");
        addElement(tr, "th", timeList[i]);
        for (nh of nhList) {
            addElement(tr, "td", Math.round(nh));
        }
        addElement(tr, "td", Math.round(usedList[i]));
        addElement(tr, "td", Math.round(expectedList[i]));
        i++;
    }
}

const addElement = (parent, type, text = "", colspan = 1) => {
    const e = document.createElement(type);
    if (text.length != 0) {
        e.innerText = text;
    }
    if (colspan != 1) {
        // console.log(colspan);
        e.colSpan = colspan;
    }
    parent.appendChild(e);
    return e;
}

main();


