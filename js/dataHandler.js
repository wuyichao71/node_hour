const handleNHData = (project) => {
    const result = {
        time1: [],
        used1: [],
        expected1: [],
        time2: [],
        used2: [],
        expected2: [],
    }

    month = handleNHDataEach(project['data1'], project['expected1'], 0, result.time1, result.used1, result.expected1);
    handleNHDataEach(project['data2'], project['expected2'], month - 1, result.time2, result.used2, result.expected2);
    return result;
}

const handleNHDataEach = (data, expected, month, timeList, usedList, expectedList) => {
    let used = 0;
    for (nhLIst of data) {
        timeList.push(getDateFromMarch(month));
        month++;
        for (nh of nhLIst) {
            used += nh;
        }
        usedList.push(used);
    }
    let dt = expected / (data.length - 1);
    for (let i = 0; i < data.length; i++) {
        expectedList.push(i * dt);
    }
    return month;
}

