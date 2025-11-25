// Mock data for the application
let students = [];
let leads = [];
let supportRequests = [];
let advisors = [];
let journeyTimelineData = [];
let openTasksData = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeMockData();
    setupEventListeners();
    populateAdvisorFlowUI();
    populateJourneyLensUI();
}

function initializeMockData() {
    students = [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' }
    ];

    advisors = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ];

    supportRequests = [
        { student: 'John Doe', requestType: 'Academic Advising', status: 'New', assignedAdvisor: 'Alice', lastUpdated: '2024-05-20' },
        { student: 'Jane Smith', requestType: 'Financial', status: 'In Progress', assignedAdvisor: 'Bob', lastUpdated: '2024-05-19' }
    ];

    journeyTimelineData = [
        { stage: 'Inquiry', status: 'Complete', dates: '2024-04-01 to 2024-04-05' },
        { stage: 'Application in Progress', status: 'In Progress', dates: '2024-04-06 to present' }
    ];

    openTasksData = [
        { task: 'Submit Study Permit Copy' },
        { task: 'Pay deposit' }
    ];
}

function setupEventListeners() {
    document.getElementById('lead-form').addEventListener('submit', handleLeadFormSubmit);
    document.getElementById('new-request-btn').addEventListener('click', () => {
        document.getElementById('new-request-form-container').style.display = 'block';
    });
    document.getElementById('create-student-btn').addEventListener('click', handleCreateStudent);
    document.getElementById('new-request-form').addEventListener('submit', handleNewRequestFormSubmit);
    document.getElementById('status-filter').addEventListener('change', handleFilterChange);
    document.getElementById('request-type-filter').addEventListener('change', handleFilterChange);
    document.getElementById('advisor-filter').addEventListener('change', handleFilterChange);
    document.getElementById('add-stage-btn').addEventListener('click', handleAddJourneyStage);
    document.getElementById('add-task-btn').addEventListener('click', handleAddTask);
}

function handleLeadFormSubmit(event) {
    event.preventDefault();

    const firstName = document.getElementById('first_name').value;
    const lastName = document.getElementById('last_name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const goal = document.getElementById('goal').value;
    const interest = document.getElementById('interest').value;

    const newLead = {
        id: leads.length + 1,
        firstName,
        lastName,
        email,
        phone,
        goal,
        interest
    };
    leads.push(newLead);
    console.log('New lead created:', newLead);
    console.log('All leads:', leads);

    const suggestionCard = document.getElementById('suggestion-card');
    const suggestionText = document.getElementById('suggestion-text');

    let suggestion = '';

    if (goal === 'Improve English') {
        suggestion = 'EAP / English for Academic Purposes';
    } else if (goal === 'University Transfer' && interest.toLowerCase().includes('computer science')) {
        suggestion = 'Associate of Science – Computer Science (or similar)';
    } else if (goal === 'Associate Degree' && interest.toLowerCase().includes('business')) {
        suggestion = 'Associate of Arts – Business themed programs';
    } else if (goal === 'Not Sure') {
        suggestion = 'University Transfer + recommendation to speak with an advisor';
    }

    if (suggestion) {
        suggestionText.textContent = suggestion;
        suggestionCard.style.display = 'block';
        suggestionCard.dataset.leadId = newLead.id;
    } else {
        suggestionCard.style.display = 'none';
    }
}

function handleCreateStudent() {
    const suggestionCard = document.getElementById('suggestion-card');
    const leadId = parseInt(suggestionCard.dataset.leadId, 10);
    const lead = leads.find(l => l.id === leadId);

    if (lead) {
        const suggestionText = document.getElementById('suggestion-text').textContent;
        const newStudent = {
            id: students.length + 1,
            name: `${lead.firstName} ${lead.lastName}`,
            current_stage: 'Inquiry',
            intended_program_type: suggestionText,
        };
        students.push(newStudent);
        console.log('New student created:', newStudent);
        console.log('All students:', students);
    }
}

function handleAddJourneyStage() {
    const newStage = {
        stage: 'New Stage',
        status: 'In Progress',
        dates: new Date().toISOString().slice(0, 10),
    };
    journeyTimelineData.push(newStage);
    populateJourneyLensUI();
}

function handleAddTask() {
    const newTask = {
        task: 'New Task',
    };
    openTasksData.push(newTask);
    populateJourneyLensUI();
}

function handleFilterChange() {
    populateAdvisorFlowUI();
}

function handleNewRequestFormSubmit(event) {
    event.preventDefault();

    const student = document.getElementById('student-select').value;
    const requestType = document.getElementById('request-type').value;
    const description = document.getElementById('description').value;
    const contactMethod = document.getElementById('contact-method').value;
    const assignedAdvisor = document.getElementById('assign-advisor').value;

    const newRequest = {
        student,
        requestType,
        status: 'New',
        assignedAdvisor,
        lastUpdated: new Date().toISOString().slice(0, 10),
    };

    supportRequests.push(newRequest);
    populateAdvisorFlowUI();
    document.getElementById('new-request-form-container').style.display = 'none';
    event.target.reset();
}

function populateAdvisorFlowUI() {
    const statusFilter = document.getElementById('status-filter').value;
    const requestTypeFilter = document.getElementById('request-type-filter').value;
    const advisorFilterValue = document.getElementById('advisor-filter').value;

    const filteredRequests = supportRequests.filter(req => {
        return (
            (statusFilter === '' || req.status === statusFilter) &&
            (requestTypeFilter === '' || req.requestType === requestTypeFilter) &&
            (advisorFilterValue === '' || req.assignedAdvisor === advisorFilterValue)
        );
    });

    // Populate support requests table
    const requestsTableBody = document.querySelector('#requests-table tbody');
    requestsTableBody.innerHTML = ''; // Clear existing rows
    filteredRequests.forEach(req => {
        const row = requestsTableBody.insertRow();
        row.innerHTML = `
            <td>${req.student}</td>
            <td>${req.requestType}</td>
            <td>${req.status}</td>
            <td>${req.assignedAdvisor}</td>
            <td>${req.lastUpdated}</td>
            <td><a href="#">Open Student</a></td>
        `;
    });

    // Populate advisor filter
    const advisorFilter = document.getElementById('advisor-filter');
    advisors.forEach(advisor => {
        const option = document.createElement('option');
        option.value = advisor.name;
        option.textContent = advisor.name;
        advisorFilter.appendChild(option);
    });

    // Populate advisor caseload
    const caseloadList = document.getElementById('caseload-list');
    caseloadList.innerHTML = ''; // Clear existing items
    advisors.forEach(advisor => {
        const li = document.createElement('li');
        li.textContent = `${advisor.name}: 0 active students`; // Replace with actual caseload
        caseloadList.appendChild(li);
    });

    // Populate student select in new request form
    const studentSelect = document.getElementById('student-select');
    students.forEach(student => {
        const option = document.createElement('option');
        option.value = student.name;
        option.textContent = student.name;
        studentSelect.appendChild(option);
    });

    // Populate assign advisor select in new request form
    const assignAdvisorSelect = document.getElementById('assign-advisor');
    advisors.forEach(advisor => {
        const option = document.createElement('option');
        option.value = advisor.name;
        option.textContent = advisor.name;
        assignAdvisorSelect.appendChild(option);
    });
}

function populateJourneyLensUI() {
    const journeyOverviewData = {
        currentStage: 'Application in Progress',
        intakeTerm: 'Winter 2026',
        campusPreference: 'Burnaby',
        riskFlag: 'None'
    };

    const journeyTimelineData = [
        { stage: 'Inquiry', status: 'Complete', dates: '2024-04-01 to 2024-04-05' },
        { stage: 'Application in Progress', status: 'In Progress', dates: '2024-04-06 to present' }
    ];

    const openTasksData = [
        { task: 'Submit Study Permit Copy' },
        { task: 'Pay deposit' }
    ];

    document.getElementById('current-stage').textContent = journeyOverviewData.currentStage;
    document.getElementById('intake-term').textContent = journeyOverviewData.intakeTerm;
    document.getElementById('campus-preference').textContent = journeyOverviewData.campusPreference;
    document.getElementById('risk-flag').textContent = journeyOverviewData.riskFlag;

    const timelineList = document.getElementById('timeline-list');
    timelineList.innerHTML = ''; // Clear existing items
    journeyTimelineData.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.stage} - ${item.status} (${item.dates})`;
        timelineList.appendChild(li);
    });

    const taskList = document.getElementById('task-list');
    taskList.innerHTML = ''; // Clear existing items
    openTasksData.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.task;
        taskList.appendChild(li);
    });
}
