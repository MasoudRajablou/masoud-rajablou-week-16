import { useEffect, useState } from "react";

import cities from "../cities.json";

import styles from "./AutoComplete.module.css";

function AutoComplete() {
  const [changed, setChanged] = useState("");
  const [filteredCity, setFilterCity] = useState([]);
  const [showList, setShowList] = useState(false);
  const [wrongChar, setWrongChar] = useState(false);

  useEffect(() => {
    if (!changed) {
      setFilterCity([]);
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(changed)) {
      setFilterCity([]);
      setWrongChar(true);
      setChanged("");
      return;
    } else {
      setWrongChar(false);
    }

    setFilterCity(cities.filter(city => city.startsWith(changed)));
  }, [changed]);

  const keyHandler = e => {
    if (!filteredCity.length) return;

    if (e.key === "ArrowDown" || e.key === "Enter") {
      setShowList(false);
      setChanged(filteredCity[0]);
    }

    if (e.key === "Backspace") {
      setShowList(true);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <input
          className={styles.input}
          type="text"
          placeholder="Search ..."
          onChange={event => {
            setChanged(event.target.value);
            setShowList(true);
          }}
          autoComplete="on"
          onKeyDown={keyHandler}
          value={changed}
        />
        <input
          className={styles.suggestion}
          disabled
          placeholder={
            (!!changed && !!filteredCity.length && filteredCity[0]) || ""
          }
        />
        {!!showList && (
          <div className={styles.list}>
            {!!changed.length && (
              <>
                {filteredCity.map(city => (
                  <p
                    key={city}
                    onClick={e => {
                      setShowList(false);
                      setFilterCity([e.target.innerText]);
                      setChanged(e.target.innerText);
                    }}
                  >
                    {city}
                  </p>
                ))}
              </>
            )}
          </div>
        )}
      </div>
      <div>
        {!!wrongChar && (
          <p className={styles.wrongChar}>Please use english letters.</p>
        )}
      </div>
      <div>
        {!!changed.length && !/^[A-Z]+$/.test(changed.slice(0, 1)) && (
          <p className={styles.case}>It's case-sensitive. 😉</p>
        )}
      </div>
    </>
  );
}

export default AutoComplete;
