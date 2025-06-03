const drawPicture = (dataInfo, project, user) => {
    const body = document.getElementById("body");
    let div = document.createElement('div');
    div.classList.add("pic-container");
    body.appendChild(div);

    addCanvas(div, dataInfo.time1, project['data1'], user, dataInfo.used1, dataInfo.expected1);
    addCanvas(div, dataInfo.time2, project['data2'], user, dataInfo.used2, dataInfo.expected2);
}

const addCanvas = (div, timeList, data, user, usedList, expectedList) => {
    let canvas = document.createElement('canvas');
    canvas.classList.add("canvas");
    div.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const lineData = {
        type: "line",
        data: {
            labels: timeList,
            datasets: []
        },
    }

    lineData.data.datasets.push({label: 'Used', data: usedList});

    lineData.data.datasets.push({label: 'Expected', data: expectedList});

    console.log(data[0].length);
    for (let i = 0; i < data[0].length; i++) {
        let userUsedData = [];
        let userUsed = 0;
        for (nhData of data) {
            userUsed += nhData[i];
            userUsedData.push(userUsed);
        }
        console.log(userUsedData);
        lineData.data.datasets.push({label: user[i].id, data: userUsedData})
    }

    new Chart(ctx, lineData);
}