import React, { useState } from "react";
import { Dialog, Icon } from "./UI.jsx";

export default function EditChild({ child, save, close }) {
  const [name, setName] = useState(child.name);
  const [age, setAge] = useState(child.age);
  return (
    <Dialog title="Your little learner" close={close}>
      <p className="dialog-intro">
        A few little details make this space their own.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim())
            save({
              name: name.trim(),
              age: Number(age),
              avatar: name.trim().slice(0, 1).toUpperCase(),
            });
        }}
      >
        <label className="field">
          Child’s first name
          <input
            autoComplete="off"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={30}
            required
            placeholder="First name"
          />
        </label>
        <label className="field">
          Age
          <select
            aria-label="Age"
            value={age}
            onChange={(event) => setAge(event.target.value)}
          >
            {[3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} years old
              </option>
            ))}
          </select>
        </label>
        <div className="dialog-actions">
          <button type="button" className="button secondary" onClick={close}>
            Cancel
          </button>
          <button className="button primary" disabled={!name.trim()}>
            Save changes
            <Icon name="check" size={17} />
          </button>
        </div>
      </form>
    </Dialog>
  );
}
