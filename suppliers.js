const suppliersData = [
  { id: 'Supplier1', capacity: 100, costPerUnit: 2 },
  { id: 'Supplier2', capacity: 80, costPerUnit: 3 },
  { id: 'Supplier3', capacity: 50, costPerUnit: 4 }
];


function allocateResources(demand, deliveryChannels) {
  let allocation = {};
  let unmetDemand = [];
  let totalCost = 0;

  
  let suppliers = suppliersData.map(s => ({ ...s }));

  demand.forEach((d, index) => {
    const districtId = `District${index + 1}`;
    allocation[districtId] = 0;
    let remainingDemand = d;

   
    let availableChannels = deliveryChannels.filter(ch =>
      ch.districtsServed.includes(districtId)
    );

    for (const supplier of suppliers) {
      if (remainingDemand <= 0) break;

      for (const channel of availableChannels) {
        if (remainingDemand <= 0) break;

        const supply = Math.min(
          remainingDemand,
          supplier.capacity,
          channel.maxTransferRate
        );

        if (supply > 0) {
          allocation[districtId] += supply;
          remainingDemand -= supply;
          supplier.capacity -= supply;
          channel.maxTransferRate -= supply;
          totalCost += supply * supplier.costPerUnit;
        }
      }
    }

    
    if (remainingDemand > 0) {
      unmetDemand.push({
        district: districtId,
        unmet: remainingDemand,
        reason: "Supplier/Channel Limit"
      });
    }
  });

  return { allocation, totalCost, unmetDemand };
}

module.exports = { allocateResources };
