let searchInputEl = document.getElementById("searchInput");
let searchResults = document.getElementById("searchResults");
let spinner = document.getElementById("spinner");

function createAndAppendSearchResult(result) {
    //Create Result item 

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("result-item");
    searchResults.appendChild(resultItemEl);

    //Create title element 

    let {
        link,
        title,
        description
    } = result;
    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.classList.add("result-title");
    titleEl.textContent = title;
    searchResults.appendChild(titleEl);

    //Create Break element 

    let titlebreakEl = document.createElement("br");
    searchResults.appendChild(titlebreakEl);

    //Create URL item 

    let urlEl = document.createElement("a");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    urlEl.classList.add("result-url");
    searchResults.appendChild(urlEl);

    //Create Break element 

    let urlbreakEl = document.createElement("br");
    searchResults.appendChild(urlbreakEl);

    //Create Description element

    let DescriptionEl = document.createElement("p");
    DescriptionEl.textContent = description;
    DescriptionEl.classList.add("description-item");
    searchResults.appendChild(DescriptionEl);
}

function displaySearchResult(search_results) {
    spinner.classList.toggle("d-none");
    for (let result of search_results) {
        createAndAppendSearchResult(result);
    }
}

function searchWikipedia(event) {
    if (event.key === "Enter") {
        spinner.classList.toggle("d-none");
        searchResults.textContent = "";
        let searchVal = searchInputEl.value;
        //console.log(searchVal);
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchVal;
        let options = {
            method: "GET"
        };
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsondata) {
                let {
                    search_results
                } = jsondata;
                displaySearchResult(search_results);
            });
    }
}
searchInputEl.addEventListener("keydown", searchWikipedia);