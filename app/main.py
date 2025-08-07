import logging
from fastapi import FastAPI, Depends, HTTPException, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import List

from . import crud, models, schemas
from .database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Add logging configuration
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.exception(exc)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"message": "An unexpected error occurred."},
    )

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/domains/", response_model=schemas.Domain)
def create_domain(domain: schemas.DomainCreate, db: Session = Depends(get_db)):
    db_domain = crud.get_domain_by_name(db, name=domain.name)
    if db_domain:
        raise HTTPException(status_code=400, detail="Domain already registered")
    return crud.create_domain(db=db, domain=domain)

@app.get("/domains/", response_model=List[schemas.Domain])
def read_domains(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    domains = crud.get_domains(db, skip=skip, limit=limit)
    return domains

@app.get("/domains/{domain_id}", response_model=schemas.Domain)
def read_domain(domain_id: int, db: Session = Depends(get_db)):
    db_domain = crud.get_domain(db, domain_id=domain_id)
    if db_domain is None:
        raise HTTPException(status_code=404, detail="Domain not found")
    return db_domain

@app.put("/domains/{domain_id}", response_model=schemas.Domain)
def update_domain(domain_id: int, domain: schemas.DomainCreate, db: Session = Depends(get_db)):
    db_domain = crud.get_domain(db, domain_id=domain_id)
    if db_domain is None:
        raise HTTPException(status_code=404, detail="Domain not found")
    return crud.update_domain(db=db, domain_id=domain_id, domain_update=domain)

@app.delete("/domains/{domain_id}", response_model=schemas.Domain)
def delete_domain(domain_id: int, db: Session = Depends(get_db)):
    db_domain = crud.get_domain(db, domain_id=domain_id)
    if db_domain is None:
        raise HTTPException(status_code=404, detail="Domain not found")
    deleted_domain = schemas.Domain.from_orm(db_domain)
    crud.delete_domain(db=db, domain_id=domain_id)
    return deleted_domain
