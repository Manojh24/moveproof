import { dateLabel, inspectionType } from "../models.js";
import styles from "../styles/ComparisonTable.module.css";

export default function ComparisonTable({ first, second }) {
  const firstRooms = new Map(
    first.rooms.map((room) => [room.name.toLowerCase(), room]),
  );
  const secondRooms = new Map(
    second.rooms.map((room) => [room.name.toLowerCase(), room]),
  );
  // Chunzhang Liu: I saw why combining both sets of room names matters in
  // the Beacon Street demo. The hallway still showed up with its original
  // scratch and a clear "Missing observation" for move-out.
  const names = new Set([...firstRooms.keys(), ...secondRooms.keys()]);

  return (
    <div
      className={styles["comparison-table-scroll"]}
      tabIndex={0}
      role="region"
      aria-label="Room comparison table"
    >
      <table className={styles["comparison-table"]}>
        <thead>
          <tr>
            <th scope="col">Room</th>
            <th scope="col">
              Move-in <time dateTime={first.date}>{dateLabel(first.date)}</time>
            </th>
            <th scope="col">
              Move-out{" "}
              <time dateTime={second.date}>{dateLabel(second.date)}</time>
            </th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {[...names].map((name) => {
            const before = firstRooms.get(name);
            const after = secondRooms.get(name);
            const status =
              !before || !after
                ? "Missing observation"
                : before.condition !== after.condition
                  ? "Condition changed"
                  : "Same condition";
            return (
              <tr key={name}>
                <th scope="row">{before?.name || after.name}</th>
                {[before, after].map((room, index) => (
                  <td key={index}>
                    {room ? (
                      <>
                        <strong>{room.condition}</strong>
                        {room.notes && <p>{room.notes}</p>}
                        {/* Chunzhang Liu: Both living room links read "Photo 1".
                            Could the accessible name include the room and phase,
                            e.g. "Photo 1, Living room, move-in"? That would help
                            someone browsing a screen reader's list of links. */}
                        {room.links.map((link, photo) => (
                          <a
                            key={link + photo}
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Photo {photo + 1} ↗
                          </a>
                        ))}
                      </>
                    ) : (
                      "No observation"
                    )}
                  </td>
                ))}
                <td>
                  <span
                    className={
                      status === "Same condition"
                        ? `${styles["comparison-status"]} ${styles.stable}`
                        : styles["comparison-status"]
                    }
                  >
                    {status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

ComparisonTable.propTypes = {
  first: inspectionType.isRequired,
  second: inspectionType.isRequired,
};
