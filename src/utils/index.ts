import moment from "moment-timezone";
import type {IRate, IRatesData} from "../types";

const META_LINE_REGEX = /^\d{2}\s[A-Z][a-z]{2}\s\d{4}\s#\d+$/;
const HEADER_LINE_REGEX = /^Country\|Currency\|Amount\|Code\|Rate$/;
const RATE_LINE_REGEX = /^[A-Za-z\s]+?\|[A-Za-z\s]+?\|\d+(?:\.\d+)?\|[A-Z]{3}\|\d+(?:\.\d+)?$/;

export const parseRates = (ratesData: string): IRatesData => {
    const lines = ratesData.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length < 3) {
        throw new Error('Invalid file content');
    }

    const [meta, header, ...rows] = lines;

    // validate
    if (!META_LINE_REGEX.test(meta)) {
        throw new Error('Invalid file content - meta line');
    }
    if (!HEADER_LINE_REGEX.test(header)) {
        throw new Error('Invalid file content - header line');
    }
    const invalidLines = rows.filter(line => !RATE_LINE_REGEX.test(line));

    if (invalidLines.length > 0) {
        throw new Error(`Invalid file content - wrong lines:\n${invalidLines.join("\n")}`);
    }

    const [date, sequence] = meta.split('#').map(s => s.trim());
    const columns = header.split('|').map(s => s.trim());

    const rates: IRate[] = rows.map(line => {
        const [country, currency, amountStr, code, rateStr] = line.split('|');
        const amount = Number(amountStr);
        const rate = Number(rateStr.replace(',', '.'));
        return {country, currency, amount, code, rate};
    })

    return {date, sequence, columns, rates};
};

export const getNextUpdateTimestampInMs = (): number => {
    const now = moment().tz('Europe/Prague');
    const time: moment.MomentSetObject = {hour: 14, minute: 35, second: 0, millisecond: 0};

    // Today's 14:35 CET
    const today1435 = now.clone().set(time);

    if (now.isBefore(today1435)) {
        return today1435.diff(now, 'millisecond');
    }

    // fetch at 14:35 tomorrow and next to make sure we have the latest data from CNB
    const tomorrow1435 = now
        .clone()
        .add(1, 'day').set(time);

    return tomorrow1435.diff(now, 'millisecond');
};