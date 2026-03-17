<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DSA 301 - Sketch 1: Urbanization vs City Population Growth</title>
    <script src="https://cdn.plot.ly/plotly-2.27.0.min.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Arial, sans-serif;
            background: #f5f5f5;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 2px 16px rgba(0,0,0,0.08);
            padding: 32px;
            max-width: 960px;
            width: 100%;
        }
        h1 {
            font-size: 20px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 4px;
        }
        .subtitle {
            font-size: 14px;
            color: #666;
            margin-bottom: 24px;
        }
        #chart { width: 100%; height: 520px; }
        .footer {
            margin-top: 16px;
            font-size: 12px;
            color: #999;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>How Did Urbanization Affect Population Growth in Turkey?</h1>
        <p class="subtitle">İstanbul vs Van population trajectories overlaid with Turkey's urbanization rate (1927–2024)</p>
        <div id="chart"></div>
        <p class="footer">Data source: TÜİK Census Data & İstatistik Göstergeler 1923–2011 (Publication No: 3890) | DSA 301 Project 1</p>
    </div>

    <script>
        // === CITY POPULATION DATA (TÜİK Census) ===
        const years = [1927,1935,1940,1945,1950,1955,1960,1965,1970,1975,1980,1985,1990,2000,
                       2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,
                       2021,2022,2023,2024];

        const istanbul = [794444,883599,991237,1078399,1166477,1533822,1882092,2293823,3019032,
                          3904588,4741890,5842985,7309190,10018735,12573836,12697164,12915158,
                          13255685,13624240,13854740,14160467,14377018,14657434,14804116,15029231,
                          15067724,15519267,15462452,15840900,15907951,15655924,15701602];

        const van = [75329,143434,112975,127858,145944,175250,211034,266840,325763,386314,
                     468646,547216,637433,877524,979671,1004369,1022310,1035418,1022532,
                     1051975,1070113,1085542,1096397,1100190,1106891,1123784,1136757,
                     1149342,1141015,1128749,1127612,1118087];

        // === URBANIZATION RATE DATA (TÜİK + World Bank) ===
        const urbYears = [1927,1935,1940,1945,1950,1955,1960,1965,1970,1975,1980,1985,1990,2000,2007,2011,2024];
        const urbValues = [24.2,23.5,24.4,24.9,25.0,28.8,31.9,34.4,38.4,41.8,43.9,53.0,59.0,64.7,67.8,70.5,77.9];

        // === TRACES ===
        const traceIstanbul = {
            x: years,
            y: istanbul,
            name: 'İstanbul',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#1a5fb4', width: 3 },
            marker: { size: 4 },
            yaxis: 'y1',
            hovertemplate: '<b>İstanbul</b><br>Year: %{x}<br>Population: %{y:,.0f}<extra></extra>'
        };

        const traceVan = {
            x: years,
            y: van,
            name: 'Van',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#9b3d6e', width: 3 },
            marker: { size: 4 },
            yaxis: 'y1',
            hovertemplate: '<b>Van</b><br>Year: %{x}<br>Population: %{y:,.0f}<extra></extra>'
        };

        const traceUrb = {
            x: urbYears,
            y: urbValues,
            name: 'Urbanization Rate (%)',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#0f6e56', width: 2.5, dash: 'dash' },
            marker: { size: 6, symbol: 'triangle-up' },
            yaxis: 'y2',
            hovertemplate: '<b>Urbanization</b><br>Year: %{x}<br>Rate: %{y:.1f}%<extra></extra>'
        };

        // === LAYOUT ===
        const layout = {
            autosize: true,
            margin: { l: 80, r: 80, t: 20, b: 60 },
            legend: {
                x: 0.02,
                y: 0.98,
                bgcolor: 'rgba(255,255,255,0.85)',
                bordercolor: '#ddd',
                borderwidth: 1,
                font: { size: 13 }
            },
            xaxis: {
                title: { text: 'Year', font: { size: 14, color: '#555' } },
                tickfont: { size: 12 },
                gridcolor: '#eee',
                dtick: 10
            },
            yaxis: {
                title: { text: 'Population', font: { size: 14, color: '#555' } },
                tickfont: { size: 12, color: '#555' },
                gridcolor: '#eee',
                rangemode: 'tozero',
                tickformat: ',.0f',
                side: 'left'
            },
            yaxis2: {
                title: { text: 'Urbanization Rate (%)', font: { size: 14, color: '#0f6e56' } },
                tickfont: { size: 12, color: '#0f6e56' },
                overlaying: 'y',
                side: 'right',
                range: [0, 100],
                ticksuffix: '%',
                showgrid: false
            },
            hovermode: 'x unified',
            plot_bgcolor: '#ffffff',
            paper_bgcolor: '#ffffff',

            // === ANNOTATIONS for key insights ===
            annotations: [
                {
                    x: 1990,
                    y: 7309190,
                    xref: 'x',
                    yref: 'y1',
                    text: 'Rapid growth era<br>İstanbul doubles 1980→2000',
                    showarrow: true,
                    arrowhead: 2,
                    arrowsize: 1,
                    arrowwidth: 1.5,
                    arrowcolor: '#1a5fb4',
                    ax: -80,
                    ay: -50,
                    font: { size: 11, color: '#1a5fb4' },
                    bgcolor: 'rgba(255,255,255,0.8)',
                    borderpad: 4
                },
                {
                    x: 1985,
                    y: 53.0,
                    xref: 'x',
                    yref: 'y2',
                    text: 'Urbanization crosses 50%',
                    showarrow: true,
                    arrowhead: 2,
                    arrowsize: 1,
                    arrowwidth: 1.5,
                    arrowcolor: '#0f6e56',
                    ax: 60,
                    ay: 40,
                    font: { size: 11, color: '#0f6e56' },
                    bgcolor: 'rgba(255,255,255,0.8)',
                    borderpad: 4
                }
            ]
        };

        const config = {
            responsive: true,
            displayModeBar: true,
            modeBarButtonsToRemove: ['lasso2d', 'select2d'],
            displaylogo: false
        };

        Plotly.newPlot('chart', [traceIstanbul, traceVan, traceUrb], layout, config);
    </script>
</body>
</html>
