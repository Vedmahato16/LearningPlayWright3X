let responseTime = 850;
let sla = 1000;
let slaStatus = responseTime <= sla ? "Within sla" : "sla breached";

console.log(`Response: ${responseTime}ms - ${slaStatus}`);

//Template Leterals

console.log(`What is the SLA time? - ${sla}ms`);
