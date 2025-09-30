const sanitizeRow = (row) => {
    if (!row.name || !row.name.trim()) return null; // skip rows without a name

    return {
        name: row.name.trim(),
        ingredients: row.ingredients
            ? row.ingredients.split(',').map(i => i.trim())
            : [],
        diet: row.diet || '',
        prep_time: row.prep_time?.toString() === "-1" ? "Not Available" : row.prep_time?.toString() || "Not Available",
        cook_time: row.cook_time?.toString() === "-1" ? "Not Available" : row.cook_time?.toString() || "Not Available",
        flavor_profile: row.flavor_profile?.toString() === "-1" ? "Not Available" : row.flavor_profile?.toString() || "Not Available",
        course: row.course?.toString() === "-1" ? "Not Available" : row.course?.toString() || "Not Available",
        state: row.state?.toString() === "-1" ? "Not Available" : row.state?.toString() || "Not Available",
        region: row.region?.toString() === "-1" ? "Not Available" : row.region?.toString() || "Not Available",
    };
};

module.exports = sanitizeRow;
