const jobs = [
  {
    "id": 1,
    "company": "Photosnap",
    "logo": "./images/photosnap.svg",
    "new": true,
    "featured": true,
    "position": "Senior Frontend Developer",
    "role": "Frontend",
    "level": "Senior",
    "postedAt": "1d ago",
    "contract": "Full Time",
    "location": "USA Only",
    "languages": ["HTML", "CSS", "JavaScript"],
    "tools": []
  },
  {
    "id": 2,
    "company": "Manage",
    "logo": "./images/manage.svg",
    "new": true,
    "featured": true,
    "position": "Fullstack Developer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "1d ago",
    "contract": "Part Time",
    "location": "Remote",
    "languages": ["Python"],
    "tools": ["React"]
  },
  {
    "id": 3,
    "company": "Account",
    "logo": "./images/account.svg",
    "new": true,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2d ago",
    "contract": "Part Time",
    "location": "USA Only",
    "languages": ["JavaScript"],
    "tools": ["React", "Sass"]
  },
  {
    "id": 4,
    "company": "MyHome",
    "logo": "./images/myhome.svg",
    "new": false,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "5d ago",
    "contract": "Contract",
    "location": "USA Only",
    "languages": ["CSS", "JavaScript"],
    "tools": []
  },
  {
    "id": 5,
    "company": "Loop Studios",
    "logo": "./images/loop-studios.svg",
    "new": false,
    "featured": false,
    "position": "Software Engineer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "1w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["JavaScript", "Ruby"],
    "tools": ["Sass"]
  },
  {
    "id": 6,
    "company": "FaceIt",
    "logo": "./images/faceit.svg",
    "new": false,
    "featured": false,
    "position": "Junior Backend Developer",
    "role": "Backend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "UK Only",
    "languages": ["Ruby"],
    "tools": ["RoR"]
  },
  {
    "id": 7,
    "company": "Shortly",
    "logo": "./images/shortly.svg",
    "new": false,
    "featured": false,
    "position": "Junior Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["HTML", "JavaScript"],
    "tools": ["Sass"]
  },
  {
    "id": 8,
    "company": "Insure",
    "logo": "./images/insure.svg",
    "new": false,
    "featured": false,
    "position": "Junior Frontend Developer",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "2w ago",
    "contract": "Full Time",
    "location": "USA Only",
    "languages": ["JavaScript"],
    "tools": ["Vue", "Sass"]
  },
  {
    "id": 9,
    "company": "Eyecam Co.",
    "logo": "./images/eyecam-co.svg",
    "new": false,
    "featured": false,
    "position": "Full Stack Engineer",
    "role": "Fullstack",
    "level": "Midweight",
    "postedAt": "3w ago",
    "contract": "Full Time",
    "location": "Worldwide",
    "languages": ["JavaScript", "Python"],
    "tools": ["Django"]
  },
  {
    "id": 10,
    "company": "The Air Filter Company",
    "logo": "./images/the-air-filter-company.svg",
    "new": false,
    "featured": false,
    "position": "Front-end Dev",
    "role": "Frontend",
    "level": "Junior",
    "postedAt": "1mo ago",
    "contract": "Part Time",
    "location": "Worldwide",
    "languages": ["JavaScript"],
    "tools": ["React", "Sass"]
  }
];


const jobsListcontainer = document.getElementById('jobs-list-container');
const joblistfilteredcontainer = document.getElementById("job-list-filtered-container")


jobs.forEach(function (job) {
  





  if (job.new === true && job.featured === true && job.languages.length === 3) {
       
    jobsListcontainer.innerHTML += `
        <div class="job-box-container new">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
            <button>New!</button>
            <button>featured</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contract">${job.contract}</span> .
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.languages[1]}</button>
          <button class="btn">${job.languages[2]}</button>
        </div>
      </div>
       `
  } else  if (job.new === true && job.featured === true && job.languages.length === 1 && job.tools.length === 1) {
       jobsListcontainer.innerHTML += `
        <div class="job-box-container new">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
            <button>New!</button>
            <button>featured</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contract">${job.contract}</span> .
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.tools[0]}</button>
        </div>
      </div>
       `
       
  } else if(job.new === true && job.languages.length === 1 && job.tools.length === 2){
    jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
            <button>New</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> .
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.tools[0]}</button>
          <button class="btn">${job.tools[1]}</button>
        </div>
      </div>
    `
  } else {
  if (job.postedAt === "5d ago") {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.languages[1]}</button>
        </div>
      </div>
    `
  }
    if (job.postedAt === "1w ago") {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.languages[1]}</button>
          <button class="btn">${job.tools[0]}</button>
        </div>
      </div>
    `
  }
      if (job.postedAt === "2w ago" && job.languages.length === 1) {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.tools[0]}</button>
        </div>
      </div>
    `
  }
        if (job.postedAt === "2w ago" && job.languages.length === 2) {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.languages[1]}</button>
          <button class="btn">${job.tools[0]}</button>
        </div>
      </div>
    `
  }
        if (job.postedAt === "3w ago" && job.languages.length === 2) {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.languages[1]}</button>
          <button class="btn">${job.tools[0]}</button>
        </div>
      </div>
    `
  }
          if (job.postedAt === "1mo ago" && job.languages.length === 1) {
            jobsListcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${job.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${job.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${job.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${job.postedAt}</span> .
            <span class="job-contrat">${job.contract}</span> . 
            <span class="job-location">${job.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${job.role}</button>
          <button class="btn">${job.level}</button>
          <button class="btn">${job.languages[0]}</button>
          <button class="btn">${job.tools[0]}</button>
          <button class="btn">${job.tools[1]}</button>
        </div>
      </div>
    `
  }
  }
const btns = document.querySelectorAll(".btn");
btns.forEach(function (btn) {
  btn.addEventListener('click', (event) => {
    const filterCase = document.querySelector(".filter-case")
    const filterCasediv = document.querySelector(".filter-case-btns");
    filterCasediv.innerHTML += `
     <div>
      <button>
        ${btn.textContent}
      </button>
      <img src="./images/icon-remove.svg" / class="remove">
      </div>
    `;
    const filterremovecase = document.querySelector(".filter-remove-case");
  filterremovecase.addEventListener("click", function () {
      filterCasediv.innerHTML =" ";
      filterCase.style.display = "none"
      joblistfilteredcontainer.innerHTML = " ";
      jobsListcontainer.style.display = "block";
    });
    const remove = document.querySelector(".remove");
    remove.addEventListener("click", function () {
      filterCasediv.innerHTML =" ";
      filterCase.style.display = "none"
      joblistfilteredcontainer.innerHTML = " ";
      jobsListcontainer.style.display = "block";
    });

    filterCase.style.display = "flex";
    jobs.forEach(function (num) {
      
        if (btn.textContent === num.role || btn.textContent === num.level || num.languages.includes(btn.textContent) || num.tools.includes(btn.textContent)) {
          jobsListcontainer.style.display = "none";
  if (num.new === true && num.featured === true && num.languages.length === 3) {
       
    joblistfilteredcontainer.innerHTML += `
        <div class="job-box-container new">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
            <button>New!</button>
            <button>featured</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .x
            <span class="job-contract">${num.contract}</span> .
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.languages[1]}</button>
          <button class="btn">${num.languages[2]}</button>
        </div>
      </div>
       `
  }
  if (num.new === true && num.featured === true && num.languages.length === 1 && num.tools.length === 1) {
       joblistfilteredcontainer.innerHTML += `
        <div class="job-box-container new">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
            <button>New!</button>
            <button>featured</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contract">${num.contract}</span> .
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.tools[0]}</button>
        </div>
      </div>
       `
       
  }
   if(num.new === true && num.languages.length === 1 && num.tools.length === 2){
    joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
            <button>New</button>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> .
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.tools[0]}</button>
          <button class="btn">${num.tools[1]}</button>
        </div>
      </div>
    `
  }
// now 
if (num.postedAt === "5d ago") {
            joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.languages[1]}</button>
        </div>
      </div>
    `
  }
   else if (job.postedAt === "1w ago") {
            joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.languages[1]}</button>
          <button class="btn">${num.tools[0]}</button>
        </div>
      </div>
    `
  }
  else if (num.postedAt === "2w ago" && num.languages.length === 1) {
            joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.tools[0]}</button>
        </div>
      </div>
    `
  }
  else  if (num.postedAt === "2w ago" && num.languages.length === 2) {
            joblistfilteredcontainerr.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.languages[1]}</button>
          <button class="btn">${num.tools[0]}</button>
        </div>
      </div>
    `
  }
  else  if (num.postedAt === "3w ago" && num.languages.length === 2) {
            joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.languages[1]}</button>
          <button class="btn">${num.tools[0]}</button>
        </div>
      </div>
    `
  }
  else  if (num.postedAt === "1mo ago" && num.languages.length === 1) {
            joblistfilteredcontainer.innerHTML += `
            <div class="job-box-container">
      <div class="job-rightSide-box-description-container">
        <div class="company-logo-container">
          <img src="${num.logo}" alt="">
        </div>
        <div class="company-description-container">
          <div class="company-info-case">
            <strong>${num.company}</strong>
          </div>
          <div class="company-jobTitle-case">
            <strong>${num.position}</strong>
          </div>
          <div class="job-infoBox-container">
            <span class="job-postedAt">${num.postedAt}</span> .
            <span class="job-contrat">${num.contract}</span> . 
            <span class="job-location">${num.location}</span>
          </div>
        </div>
      </div>
      <div class="job-leftSide-box-description-container">
        <div class="job-occupation-case">
          <button class="btn">${num.role}</button>
          <button class="btn">${num.level}</button>
          <button class="btn">${num.languages[0]}</button>
          <button class="btn">${num.tools[0]}</button>
          <button class="btn">${num.tools[1]}</button>
        </div>
      </div>
    `
  }

    }
    })


    });
});
});


// console.log(btns)