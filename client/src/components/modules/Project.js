import React, {useState, useEffect} from 'react';
import {Line} from 'react-chartjs-2';

import './charts.js';


import "../../utilities.css"
import "./Project.css"

const Project = (props) => {
    const [data, setData] = useState({});
    useEffect(() => {
        const urlName = `data/project${props.index}.json`
        fetch(urlName)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setData(data);
        })
        .catch(err => {
            console.error('Fetch error:', err);
        })
    }, []);

    if (Object.keys(data) == 0) {
        return (
            <p className='u-textCenter'>Loading...</p>
        );
    }
    
    if (! data.hasOwnProperty('source')) {
        return showFugaku(data, props.userid);
    }
    if (data.source == 'fugaku') {
        return showFugaku(data, props.userid);
    }
    if (data.source == 'tsubame') {
        return showTsubame(data);
    }
}

const showFugaku = (data, userid) => {
    const colspan = 3 + userid.length;
    const data1st = handleNHDataEach(data.data1, data.expected1, 0);
    const data2nd = handleNHDataEach(data.data2, data.expected2, 6);

    const lineData1st = getLineData(data1st, userid);
    const lineData2nd = getLineData(data2nd, userid);

    const options = {
        responsive: false
    }

    return (
        <section>
            <h2 className="u-textCenter">
                {"PROJECT: " + data.name}
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>data</th>{}<th>used</th>{userid.map((item, idx) => <th key={idx}>{item.id + (item.label.length == 0 ? "" : "(" + item.label + ")")}</th>)}<th>expected</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th colSpan={colspan}>1ST TERM</th>
                    </tr>
                    <Data data={data1st}/>
                    <tr>
                        <th colSpan={colspan}>2ND TERM</th>
                    </tr>
                    <Data data={data2nd}/>
                </tbody>
            </table>
            <div className="Project-picContainer">
                <Line data={lineData1st} options={options} width={500} height={300}/>
                <Line data={lineData2nd} options={options} width={500} height={300}/>
            </div>

        </section>
    );
}

const showTsubame = (data) => {
    const options = {
        responsive: false
    }

    const lineData = {
        labels: data.times,
        datasets: [
            {
                label: "Points",
                data: data.points,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)'
            },
        ]
    }

    return (
        <section>
            <h2 className="u-textCenter">
                {"PROJECT: " + data.name}
            </h2>
            <div className="Project-picContainer">
                <Line data={lineData} options={options} width={500} height={300}/>
            </div>
        </section>

    );
}

const handleNHDataEach = (data, expected, month) => {
    let used = 0;
    const timeList = [];
    const usedList = [];
    const expectedList = [];
    for (const nhList of data) {
        timeList.push(getDateFromMarch(month));
        month++;
        for (const nh of nhList) {
            used += nh;
        }
        usedList.push(used);
    }
    let dt = expected / (data.length - 1);
    for (let i = 0; i < data.length; i++) {
        expectedList.push(i * dt);
    }
    return {
        data: data,
        time: timeList,
        used: usedList,
        expected: expectedList,
    };
}

const getDateFromMarch = (m) => {
    const month = (4 + m - 1) % 12 + 1;
    const year = 2025 + Math.floor((4 + m - 1) / 12);
    let date = new Date(`${year}-${month}-1`);
    date.setDate(date.getDate() - 1);
    return date.toLocaleDateString(); 
}

const Data = (props) => {
    let i = 0;
    const result = [];
    for (const nhList of props.data.data) {
        result.push(
            <tr key={i}>
                <th>{props.data.time[i]}</th>
                {nhList.map((item, idx) => <td key={idx}>{Math.round(item)}</td>)}
                <td key={nhList.length}>{Math.round(props.data.used[i])}</td>
                <td key={nhList.length + 1}>{Math.round(props.data.expected[i])}</td>
            </tr>
        );
        i++;
    }
    return result;
}

const getLineData = (data, user) => {
    const result = {
        labels: data.time,
        datasets: [],
    };
    result.datasets.push({label: 'Used', data: data.used,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)'
    });
    result.datasets.push({label: 'Expected', data: data.expected,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)'
    });

    for (let i = 0; i < data.data[0].length; i++) {
        let userUsedData = [];
        let userUsed = 0;
        for (const nhData of data.data) {
            userUsed += nhData[i];
            userUsedData.push(userUsed);
        }
        // console.log(userUsedData);
        result.datasets.push({label: user[i].id, data: userUsedData})
    }

    for (let i = 0; i < result.datasets.length; i++) {
        const hue = (i * 360) / result.datasets.length;
        result.datasets[i].borderColor = `hsl(${hue}, 70%, 50%)`;
        result.datasets[i].backgroundColor = `hsl(${hue}, 70%, 50%, 0.5)`;
    }
    return result;
}

export default Project;