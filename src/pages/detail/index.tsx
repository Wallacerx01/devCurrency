import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { type CoinProps } from "../home";

import styles from "./detail.module.css";

interface ResponseData {
  data: CoinProps;
}

interface ErrorData {
  error: string;
}

type DataProps = ResponseData | ErrorData;

export function Detail() {
  const { cripto } = useParams();
  const navigate = useNavigate();

  const [coin, setCoin] = useState<CoinProps>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getCoin() {
      try {
        fetch(
          `https://rest.coincap.io/v3/assets/${cripto}?apiKey=576777727093844257dadf94df9a581bad1810b137a3d4baec83d22cbbb1c68f`
        )
          .then((response) => response.json())
          .then((data: DataProps) => {
            if ("error" in data) {
              navigate("/");
              return;
            }
            const price = Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
            });

            const priceCompact = Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              notation: "compact",
            });

            const resultData = {
              ...data.data,
              formatedPrice: price.format(Number(data.data.priceUsd)),
              formatedMarket: priceCompact.format(
                Number(data.data.marketCapUsd)
              ),
              formatedVolume: priceCompact.format(
                Number(data.data.volumeUsd24Hr)
              ),
            };

            setCoin(resultData);
            setLoading(false);
          });
      } catch (err) {
        console.log(err);
        navigate("/");
      }
    }
    getCoin();
  }, [cripto]);

  if (loading || !coin) {
    return (
      <div className={styles.container}>
        <h4 className={styles.center}>Carregando detalhes...</h4>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.center}>{coin?.name}</h1>
      <h1 className={styles.center}>{coin?.symbol}</h1>

      <section className={styles.content}>
        <section className={styles.secLogo}>
          <img
            src={`https://assets.coincap.io/assets/icons/${coin?.symbol.toLocaleLowerCase()}@2x.png`}
            alt="Logo da cripto"
            className={styles.logo}
          />
        </section>

        <h1>
          {coin.name} | {coin.symbol}
        </h1>

        <p>
          <strong>Preço: </strong>
          {coin?.formatedPrice}
        </p>

        <a href="">
          <strong>Mercado: </strong>
          {coin?.formatedMarket}
        </a>
        <a href="">
          <strong>Volume: </strong>
          {coin?.formatedVolume}
        </a>
        <a href="">
          <strong>Mudança 24h: </strong>
          <span
            className={
              Number(coin?.changePercent24Hr) > 0 ? styles.Profit : styles.Loss
            }
          >
            {Number(coin?.changePercent24Hr).toFixed(2)}
          </span>
        </a>
      </section>
    </div>
  );
}
