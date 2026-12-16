import styles from "./Admin.module.css"

function Admin(){
    return (
        <div>
            <h1 className="white">Admin dashboard</h1>
            <div className={styles.adminContainer}>
                <div className={styles.cardContainer}>
                    <h2 className="gold">Add exercise</h2>
                    <p>After filling in our form, a new exercise will be created and added to our database,
                        and displayed at the end of our "exercises" page.
                    </p>
                    <br />
                    <button type="button">Create</button>
                </div>

                <div className={styles.cardContainer}>
                    <h2 className="gold">Modify exercise</h2>
                    <p>If you wish the modify an existing exercise, fill out our form to update it.</p>
                    <br />
                    <button type="button">Modify</button>
                </div>

                <div className={styles.cardContainer}>
                    <h2 className="gold">Add exercise</h2>
                    <p>Choose this option if you wish to permanently delete an exercise from our database.
                        Once confirmed, this action cannot be reverted.
                    </p>
                    <br />
                    <button type="button">Delete</button>
                </div>
            </div>
        </div>
    )
}

export default Admin;