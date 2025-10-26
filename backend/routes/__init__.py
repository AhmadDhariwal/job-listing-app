from .jobs_routes import jobs_bp

def register_routes(app):
    """Register all blueprints here"""
    app.register_blueprint(jobs_bp)
