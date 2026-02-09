import { validationResult } from "express-validator";
import { v4 as uuid } from "uuid";
import db from "../database/memory.js";
import jwt from "jsonwebtoken";

// ---------------------- LIST EVENTS ----------------------
export const listEvents = (req, res, next) => {
  try {
    let {
      q, category, venue, date_from, date_to,
      page = 1, page_size = 20,
      sort = "start_at:asc"
    } = req.query;

    page = +page;
    page_size = Math.min(+page_size, 100);
    const [sortField, sortDir] = sort.split(":");

    let events = db.events.filter(e => e.status === "published");

    // filters
    if (q) {
      const s = q.toLowerCase();
      events = events.filter(e =>
        e.title?.toLowerCase().includes(s) ||
        e.description?.toLowerCase().includes(s)
      );
    }
    if (category) events = events.filter(e => e.category?.toLowerCase() === category.toLowerCase());
    if (venue)    events = events.filter(e =>
      [e.venue, e.venue_name].some(v => v?.toLowerCase().includes(venue.toLowerCase()))
    );
    if (date_from) events = events.filter(e => new Date(e.start_at) >= new Date(date_from));
    if (date_to)   events = events.filter(e => new Date(e.start_at) <= new Date(date_to));

    // sorting
    events.sort((a, b) =>
      a[sortField] < b[sortField] ? (sortDir === "desc" ? 1 : -1) :
      a[sortField] > b[sortField] ? (sortDir === "desc" ? -1 : 1) : 0
    );

    const total = events.length;
    const data = events.slice((page - 1) * page_size, page * page_size);

    res.json({ meta: { page, page_size, total }, data });
  } catch (err) { next(err); }
};

// ---------------------- GET EVENT ----------------------
export const getEvent = (req, res, next) => {
  try {
    const event = db.events.find(e => e.id === req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });

    if (event.status !== "published") {
      const token = req.headers.authorization?.split(" ")[1];
      try {
        const user = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_change_me");
        if (user.id !== event.organizer_id)
          return res.status(403).json({ error: "Event not published" });
      } catch {
        return res.status(403).json({ error: "Event not published" });
      }
    }

    res.json({ event });
  } catch (err) { next(err); }
};

// ---------------------- CREATE EVENT ----------------------
export const createEvent = (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const event = {
      id: uuid(),
      organizer_id: req.user.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...req.body,
      capacity: +req.body.capacity || 0,
      price_cents: +req.body.price_cents || 0
    };

    db.events.push(event);
    res.status(201).json({ event });
  } catch (err) { next(err); }
};

// ---------------------- UPDATE EVENT ----------------------
export const updateEvent = (req, res, next) => {
  try {
    const event = db.events.find(e => e.id === req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    if (event.organizer_id !== req.user.id) return res.status(403).json({ error: "Forbidden" });

    Object.assign(event, req.body, {
      capacity: req.body.capacity ? +req.body.capacity : event.capacity,
      updated_at: new Date().toISOString()
    });

    res.json({ event });
  } catch (err) { next(err); }
};

// ---------------------- DELETE EVENT ----------------------
export const deleteEvent = (req, res, next) => {
  try {
    const event = db.events.find(e => e.id === req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    if (event.organizer_id !== req.user.id) return res.status(403).json({ error: "Forbidden" });

    event.status = "cancelled";
    event.updated_at = new Date().toISOString();

    res.json({ message: "Event cancelled", event });
  } catch (err) { next(err); }
};
