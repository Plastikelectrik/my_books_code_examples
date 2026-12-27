SELECT p.name, count(t.id) AS pending
FROM projects p
LEFT JOIN tasks t ON t.project_id = p.id AND t.done = 0
GROUP BY p.id
ORDER BY pending DESC;
