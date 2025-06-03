async function loadProjectFile(jsonname) {
    const response = await fetch(jsonname);
    if (!response.ok) {
        throw new Error("Can not load user!");
    }
    return await response.json();
}

async function loadProject(dirname) {
    let result = [];
    const response = await fetch(dirname);
    if (!response.ok) {
        throw new Error("Can not load project!");
    }
    const projectList = await response.json();
    for (projectFile of projectList) {
        result.push(await loadProjectFile(projectFile));
    }
    return result;
}