let countries = [], capitals = [], multiple_capitals = [], territories = [];

export async function loadData() {
    
    const status = document.getElementById("main");
    const country_data = await fetch("../data_files/countries.csv");
    const territory_data = await fetch ("../data_files/territories.csv");

    if (!country_data.ok) status.textContent = "Could not load countries.csv";
    if (!territory_data.ok) status.textContent += "\nCould not load territories.csv";

    let country_text = await country_data.text();
    let country_rows = country_text
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .filter(row => row.includes(",") && !row.startsWith("//") && row !== "");

    countries = country_rows.map(row => row.split(",")[0].trim().toUpperCase());
    capitals = country_rows.flatMap(row => row.split(",")[1].trim().toUpperCase().split("|"));
    multiple_capitals = country_rows.map(row => row.split(",")[2].trim().toUpperCase() === "TRUE");

    let territory_text = await territory_data.text();
    let territory_rows = territory_text
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .filter(row => row.includes(",") && !row.startsWith("//") && row !== "");
    
    territories = territory_rows.map(row => row.split(",")[0].trim().toUpperCase());
   
    if (status) status.textContent = `Loaded ${countries.length} countries, ${capitals.length} capitals, and ${territories.length} territories!`

    return { countries, capitals, multiple_capitals, territories };
    

}

async function main() {

    await loadData();
    
}

main();