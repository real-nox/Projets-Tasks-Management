import type {Organizations} from "../../types/GlobalTypes.ts";

export default function ListOrg({organizations}: { organizations: Organizations[] }) {
    console.log(organizations)

    const listOrgs = organizations.map((org) => {
        return (
            <option value={`${org.id}`}>{org.name}</option>
        )
    })

    return (
        <div>
            <select> {listOrgs} </select>
        </div>);
}