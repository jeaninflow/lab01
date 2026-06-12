function calc( statDate , endDate ) {

    var start = new Date(statDate);
    var end = new Date(endDate);

    var timeDiff = Math.abs(end.getTime() - start.getTime());
    var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); 

    return diffDays;


}