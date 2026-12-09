export default function Table({ people }) {
    const isAdult = age => age >= 18 ? 'tak' : 'nie';
    const format = text => text.charAt(0).toUpperCase() + text.toLowerCase().substring(1);

    return (
        <table>
            <thead>
                <th>Imię</th>
                <th>Nazwisko</th>
                <th>Wiek</th>
                <th>Czy pełnoletni?</th>
            </thead>

            <tbody>
                {people.map(p => (
                    <tr>
                        <td>{format(p.firstName)}</td>
                        <td>{format(p.lastName)}</td>
                        <td>{p.age}</td>
                        <td>{isAdult(p.age)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
