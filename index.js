const { allocateResources } = require('./suppliers');
const { districts } = require('./districts');
const { deliveryChannels } = require('./deliveryChannels');


const hourlyDemand = districts.map(district => district.demand);

function main() {
  for (let hour = 0; hour < 24; hour++) {
    console.log(`\n===== Hour ${hour + 1} =====`);

    const demand = hourlyDemand.map(d => d[hour]);

   
    let channelsCopy = deliveryChannels.map(ch => ({ ...ch }));

    const { allocation, totalCost, unmetDemand } = allocateResources(demand, channelsCopy);

    
    Object.entries(allocation).forEach(([district, allocated]) => {
      console.log(`${district} allocated = ${allocated} units`);
    });

    console.log("Total Cost =", totalCost);

    if (unmetDemand.length > 0) {
      console.log("Unmet Demand:");
      unmetDemand.forEach(u =>
        console.log(`- ${u.district}: ${u.unmet} units [${u.reason}]`)
      );
    } else {
      console.log("All demand fulfilled ✅");
    }
  }
}

main();
