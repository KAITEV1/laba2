export function findTopStudent(data) {

    if (data.length === 0) return null;
    const top = data.reduce((max, current) =>
        current.score > max.score ? current : max
    );
    return top.name;
}
