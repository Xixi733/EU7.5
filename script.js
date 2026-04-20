// 欧盟机构数据
const institutions = [
    {
        id: 1,
        name: "Rat der Europäischen Union",
        chineseName: "欧盟理事会 / 部长理事会",
        description: "Der Rat der Europäischen Union, auch als Rates der Minister bekannt, ist eines der drei Hauptorgane der EU. Er repräsentiert die Regierungen der EU-Mitgliedstaaten und trifft Entscheidungen zu legislativen und politischen Fragen.",
        moreInfo: "Der Rat trifft sich in verschiedenen Konfigurationen, je nach den behandelten Themen, wie zum Beispiel dem Außenministerrat, dem Finanzministerrat usw. Er arbeitet eng mit der Europäischen Kommission und dem Europäischen Parlament zusammen."
    },
    {
        id: 2,
        name: "Europäische Kommission",
        chineseName: "欧盟委员会",
        description: "Die Europäische Kommission ist die Exekutivbehörde der EU. Sie repräsentiert die gemeinsamen Interessen der EU und trägt die alleinige Initiative zur Gesetzgebung.",
        moreInfo: "Die Kommission besteht aus 27 Kommissaren, einem pro Mitgliedstaat. Sie verwaltet die EU-Politik, setzt EU-Recht um und verteidigt die Interessen der EU auf internationaler Ebene."
    },
    {
        id: 3,
        name: "Der Europäische Rat",
        chineseName: "欧洲理事会 / 欧盟首脑会议",
        description: "Der Europäische Rat, auch als Gipfel der EU-Staats- und Regierungschefs bekannt, legt die allgemeine politische Richtung und Prioritäten der EU fest.",
        moreInfo: "Der Europäische Rat trifft sich mindestens zweimal pro Semester. Er wird von einem Präsidenten geleitet, der für einen Zeitraum von zwei und einem halben Jahren ernannt wird."
    },
    {
        id: 4,
        name: "Das Europäische Parlament",
        chineseName: "欧洲议会",
        description: "Das Europäische Parlament ist das einzige direkt gewählte Organ der EU. Es repräsentiert die Bürgerinnen und Bürger der EU-Mitgliedstaaten.",
        moreInfo: "Das Parlament beteiligt sich an der Gesetzgebung, übt Kontrolle über die Kommission aus und genehmigt den EU-Haushalt. Es sitzt in Straßburg, seine Verwaltungsniederlassung befindet sich in Brüssel."
    },
    {
        id: 5,
        name: "Europäischer Gerichtshof",
        chineseName: "欧洲法院",
        description: "Der Europäische Gerichtshof (EuGH) ist das oberste Gericht der EU. Er gewährleistet die einheitliche Anwendung und Auslegung des EU-Rechts.",
        moreInfo: "Der EuGH sitzt in Luxemburg. Er entscheidet über Streitfragen im Zusammenhang mit EU-Recht und gewährleistet, dass Mitgliedstaaten das EU-Recht einhalten."
    }
];

// 生成卡片
function generateCards() {
    const container = document.querySelector('.institution-container');
    
    institutions.forEach(institution => {
        const card = document.createElement('div');
        card.className = 'institution-card';
        card.innerHTML = `
            <div class="card-header">
                <h2>${institution.name}</h2>
                <p>${institution.chineseName}</p>
            </div>
            <div class="card-content">
                <p>${institution.description}</p>
                <div class="more-info" style="display: none;">
                    <p>${institution.moreInfo}</p>
                </div>
            </div>
            <div class="card-footer">
                <button class="toggle-info">Mehr erfahren</button>
            </div>
        `;
        container.appendChild(card);
        
        // 添加交互功能
        const toggleButton = card.querySelector('.toggle-info');
        const moreInfo = card.querySelector('.more-info');
        
        toggleButton.addEventListener('click', () => {
            if (moreInfo.style.display === 'none') {
                moreInfo.style.display = 'block';
                toggleButton.textContent = 'Weniger anzeigen';
            } else {
                moreInfo.style.display = 'none';
                toggleButton.textContent = 'Mehr erfahren';
            }
        });
    });
}

// 页面加载完成后生成卡片
document.addEventListener('DOMContentLoaded', generateCards);