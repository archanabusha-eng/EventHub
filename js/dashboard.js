

function updateDashboard() {

    
    const registrations = JSON.parse(
        localStorage.getItem("eventHubRegistrations") || "[]"
    );


    const values = {

        
        statEvents: events.length,

       
        statRegistrations: registrations.length,

      
        statTechnical: events.filter(
            event => event.category === "Technical Workshop"
        ).length,

        
        statCultural: events.filter(
            event => event.category === "Cultural Event"
        ).length,

        
        statCancelled: registrations.filter(
            item => item.status === "Cancelled"
        ).length

    };

   
    Object.keys(values).forEach(id => {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = values[id];

        }

    });

}


document.addEventListener(
    "DOMContentLoaded",
    updateDashboard
);
