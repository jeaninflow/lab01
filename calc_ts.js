function calculateBetweenDates(startDate, endDate , unit="days") {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const differenceInTime = end.getTime() - start.getTime();
    let result;
    switch (unit) {
        case "days":
            result = differenceInTime / (1000 * 3600 * 24);
            break;
        case "hours":
            result = differenceInTime / (1000 * 3600);
            break;
        case "minutes":
            result = differenceInTime / (1000 * 60);
            break;
        case "seconds":
            result = differenceInTime / 1000;
            break;
        default:
            throw new Error("Invalid unit");
    }
    return result;
}

const startDate = "2023-01-01";
const endDate = "2023-01-10";
console.log(calculateBetweenDates(startDate, endDate)); // Default is days
console.log(calculateBetweenDates(startDate, endDate, "hours"));
console.log(calculateBetweenDates(startDate, endDate, "minutes"));
console.log(calculateBetweenDates(startDate, endDate, "seconds"));
