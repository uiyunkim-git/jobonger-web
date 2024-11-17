from fastapi import FastAPI
from .router import router as plugin_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(plugin_router, prefix="/api")

@app.get("/")
@app.get("/health")
def health():
    return {"message": "ok"}
