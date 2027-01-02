let countries = [], country_capitals = [], multiple_capitals = [], country_domain = [], country_continent = [], 
territories = [], territory_capitals = [], territory_domain = [], territory_continent = [];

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
    country_capitals = country_rows.flatMap(row => row.split(",")[1].trim().toUpperCase().split("|"));
    country_domain = country_rows.map(row => row.split(",")[3].trim().toLowerCase());

    let territory_text = await territory_data.text();
    let territory_rows = territory_text
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .filter(row => row.includes(",") && !row.startsWith("//") && row !== "");
    
    territories = territory_rows.map(row => row.split(",")[0].trim().toUpperCase());
    territory_capitals = territory_rows.map(row => row.split(",")[1].trim().toUpperCase());
    territory_domain = territory_rows.map(row => row.split(",")[2].trim().toLowerCase());
   
    if (status) status.textContent = `Loaded ${countries.length} countries, ${country_capitals.length} capitals, and ${territories.length} territories!`

    return { countries, country_capitals, country_domain, territories, territory_capitals, territory_domain};
    

}

async function main() {

    await loadData();
    
}

main();