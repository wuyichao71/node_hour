async function loadUser(jsonname) {
    const response = await fetch(jsonname);
    if (!response.ok) {
        throw new Error("Can not load user!");
    }
    return await response.json();
}


